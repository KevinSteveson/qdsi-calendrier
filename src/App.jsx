import { useState, useCallback } from 'react'
import { PHASES, INITIAL_DAYS } from './data.js'
import { useSharedDays } from './useStorage.js'
import { Badge, SaveIndicator } from './Badge.jsx'
import { DetailPanel } from './DetailPanel.jsx'
import { ListView } from './ListView.jsx'
import { CalView } from './CalView.jsx'
import { AddDayForm } from './AddDayForm.jsx'

export default function App() {
  const { days, setAndSave, saveStatus, resetDays } = useSharedDays()

  const [view,        setView]        = useState('list')
  const [selectedIso, setSelectedIso] = useState(null)
  const [calMonth,    setCalMonth]    = useState(6)
  const [calYear,     setCalYear]     = useState(2026)
  const [showAddForm, setShowAddForm] = useState(false)

  const selectedDay = days.find(d => d.iso === selectedIso) ?? null

  const selectDay = useCallback((iso) => {
    setSelectedIso(prev => prev === iso ? null : iso)
    setShowAddForm(false)
  }, [])

  const updateDay = useCallback((iso, fn) => {
    setAndSave(prev => prev.map(d => d.iso === iso ? fn(d) : d))
  }, [setAndSave])

  const onEditTask      = (i, v) => updateDay(selectedIso, d => ({ ...d, tasks: d.tasks.map((t, j) => j === i ? v : t) }))
  const onAddTask       = v      => updateDay(selectedIso, d => ({ ...d, tasks: [...d.tasks, v] }))
  const onDeleteTask    = i      => updateDay(selectedIso, d => ({ ...d, tasks: d.tasks.filter((_, j) => j !== i) }))
  const onEditShort     = v      => updateDay(selectedIso, d => ({ ...d, short: v }))
  const onChangePhase   = v      => updateDay(selectedIso, d => ({ ...d, phase: v }))
  const onChangeOeuvres = v      => updateDay(selectedIso, d => ({ ...d, oeuvres: v }))

  const addDay = (d) => {
    setAndSave(prev => {
      const next = [...prev, d]
      next.sort((a, b) => a.iso.localeCompare(b.iso))
      return next
    })
    setShowAddForm(false)
    setSelectedIso(d.iso)
  }

  const deleteDay = () => {
    setAndSave(prev => prev.filter(d => d.iso !== selectedIso))
    setSelectedIso(null)
  }

  const totalOeuvres = days.reduce((s, d) => s + (d.oeuvres ?? 0), 0)
  const counts = {
    appro: days.filter(d => d.phase === 'appro').length,
    prep:  days.filter(d => d.phase === 'prep').length,
    move:  days.filter(d => d.phase === 'move').length,
  }

  const tabStyle = active => ({
    padding: '6px 14px', fontSize: 13, borderRadius: 8,
    border: active ? '0.5px solid rgba(0,0,0,0.28)' : '0.5px solid rgba(0,0,0,0.14)',
    background: active ? '#fff' : 'transparent',
    color: active ? '#1a1a2e' : '#6c757d',
    cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5,
  })

  return (
    <div style={{ fontSize: 14 }}>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 500 }}>Déménagement QDSi 2026</div>
          <div style={{ fontSize: 12, color: '#6c757d', marginTop: 3 }}>
            {totalOeuvres} œuvres · {counts.appro}j appro · {counts.prep}j préparation · {counts.move}j déménagement
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
          <div style={{ display: 'flex', gap: 4 }}>
            <button style={tabStyle(view === 'list')} onClick={() => setView('list')}>☰ Liste</button>
            <button style={tabStyle(view === 'cal')}  onClick={() => setView('cal')}>📅 Calendrier</button>
          </div>
          <SaveIndicator status={saveStatus} />
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {Object.entries(PHASES).map(([k, p]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#6c757d' }}>
            <div style={{ width: 9, height: 9, borderRadius: 3, background: p.color }} />
            {p.label}
          </div>
        ))}
      </div>

      {/* Views */}
      {view === 'list'
        ? <ListView days={days} selectedIso={selectedIso} onSelect={selectDay} />
        : <CalView
            days={days} selectedIso={selectedIso} onSelect={selectDay}
            month={calMonth} year={calYear}
            onPrev={() => { if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1) } else setCalMonth(m => m - 1) }}
            onNext={() => { if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1) } else setCalMonth(m => m + 1) }}
          />
      }

      {/* Detail panel */}
      {selectedDay && (
        <DetailPanel
          day={selectedDay}
          onClose={() => setSelectedIso(null)}
          onEditTask={onEditTask}     onAddTask={onAddTask}
          onDeleteTask={onDeleteTask} onEditShort={onEditShort}
          onChangePhase={onChangePhase} onChangeOeuvres={onChangeOeuvres}
        />
      )}

      {/* Actions */}
      <div style={{ marginTop: 14, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <button onClick={() => { setShowAddForm(v => !v); setSelectedIso(null) }}>
          + Ajouter une journée
        </button>
        {selectedDay && (
          <button onClick={deleteDay} style={{ color: '#A32D2D', borderColor: '#F7C1C1' }}>
            Supprimer cette journée
          </button>
        )}
        <span style={{ marginLeft: 'auto' }}>
          <button onClick={resetDays} style={{ fontSize: 11, color: '#adb5bd', borderColor: 'rgba(0,0,0,0.08)' }}>
            ↺ Réinitialiser
          </button>
        </span>
      </div>

      {showAddForm && <AddDayForm onAdd={addDay} onCancel={() => setShowAddForm(false)} />}
    </div>
  )
}
