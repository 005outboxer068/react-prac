import React, { useMemo } from 'react'
import './timetable-grid.css'

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const NUM_PERIODS = 9
const BREAK_PERIOD = 2 // P3 (zero-based)
const LUNCH_PERIOD = 6 // P7 (zero-based)

export default function TimetableGrid({ entries = [], mode = 'student' }) {
  const slots = useMemo(() => buildDayPeriodMatrix(entries, mode), [entries, mode])
  return (
    <div>
      <div className="ttg">
        <div className="ttg-head">
          <div className="ttg-corner">Day</div>
          {Array.from({length: NUM_PERIODS}, (_,i)=>i).map(i => (
            <div key={i} className={periodCls(i)}>{labelForPeriod(i)}</div>
          ))}
        </div>
        <div className="ttg-body">
          {DAYS.map(day => (
            <div key={day} className="ttg-row">
              <div className="ttg-day">{day}</div>
              {renderRowCells(slots[day] || [], mode)}
            </div>
          ))}
        </div>
      </div>
      <div className="ttg-legend" aria-label="Legend">
        <span><span className="ttg-dot theory"></span>Theory</span>
        <span><span className="ttg-dot lab"></span>Lab (merged)</span>
        <span><span className="ttg-dot" style={{background:'#fde68a'}}></span>Break</span>
        <span><span className="ttg-dot" style={{background:'#fca5a5'}}></span>Lunch</span>
      </div>
    </div>
  )
}

function buildDayPeriodMatrix(entries, mode){
  const byDay = {}
  for(const day of DAYS){ byDay[day] = Array.from({length: NUM_PERIODS}, ()=>null) }
  const isLab = (e) => {
    const k = (e.kind || e.type || '').toLowerCase()
    return k.includes('lab')
  }
  for(const e of entries){
    const d = e.day || e.dayName
    const p = Number(e.periodIndex || 0)
    if(!DAYS.includes(d) || p<0 || p>=NUM_PERIODS) continue
    byDay[d][p] = {
      title: mode==='student' ? (e.courseId || '') : (e.courseCode || ''),
      sub: mode==='student' ? [e.facultyId, e.roomId].filter(Boolean).join(' • ') : [e.section, e.room].filter(Boolean).join(' • '),
      kind: e.kind,
      span: 1,
    }
    // merge next period if lab and same course/teacher/room next period
    if(isLab(e) && p+1<NUM_PERIODS){
      const next = entries.find(x => (x.day||x.dayName)===d && Number(x.periodIndex||0)===p+1)
      if(next){
        const same = (mode==='student'
          ? (next.courseId===e.courseId && next.facultyId===e.facultyId && next.roomId===e.roomId)
          : (next.courseCode===e.courseCode && next.section===e.section && next.room===e.room))
        if(same){ byDay[d][p].span = 2; byDay[d][p+1] = { hidden: true } }
      }
    }
  }
  return byDay
}

function renderRowCells(cells, mode){
  const out = []
  for(let i=0;i<cells.length;i++){
    if(i===BREAK_PERIOD){ out.push(<div key={'break'} className="ttg-fixed break">BREAK</div>); continue }
    if(i===LUNCH_PERIOD){ out.push(<div key={'lunch'} className="ttg-fixed lunch">LUNCH</div>); continue }
    const c = cells[i]
    if(c && c.hidden){ continue }
    if(c){
      out.push(
        <div key={i} className={"ttg-cell" + (c.kind?.toLowerCase().includes('lab')? ' lab':'')} style={{gridColumnEnd: `span ${c.span || 1}`}} data-kind={(c.kind||'').toUpperCase()}>
          <div className="ttg-title">{c.title || '-'}</div>
          <div className="ttg-sub">{c.sub || ''}</div>
        </div>
      )
      if((c.span||1)===2) i++
    } else {
      out.push(<div key={i} className="ttg-cell empty"><span>-</span></div>)
    }
  }
  return out
}

function periodCls(i){
  if(i===BREAK_PERIOD) return 'ttg-period break'
  if(i===LUNCH_PERIOD) return 'ttg-period lunch'
  return 'ttg-period'
}

function labelForPeriod(i){
  if(i===BREAK_PERIOD) return 'BREAK'
  if(i===LUNCH_PERIOD) return 'LUNCH'
  return `P${i+1}`
}


