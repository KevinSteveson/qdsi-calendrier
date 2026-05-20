import { useState, useEffect, useRef, useCallback } from 'react'
import { INITIAL_DAYS } from './data.js'

const STORAGE_KEY = 'qdsi_demenagement_v1'

export function useSharedDays() {
  const [days,       setDays]       = useState(INITIAL_DAYS)
  const [saveStatus, setSaveStatus] = useState('loading')
  const saveTimer = useRef(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) setDays(parsed)
      }
    } catch (e) {}
    setSaveStatus('idle')
  }, [])

  const persistDays = useCallback((newDays) => {
    setSaveStatus('saving')
    clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newDays))
        setSaveStatus('saved')
        setTimeout(() => setSaveStatus('idle'), 2500)
      } catch {
        setSaveStatus('error')
      }
    }, 600)
  }, [])

  const setAndSave = useCallback((updater) => {
    setDays(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      persistDays(next)
      return next
    })
  }, [persistDays])

  const resetDays = useCallback(() => {
    if (!window.confirm('Réinitialiser toutes les données aux valeurs par défaut ?')) return
    localStorage.removeItem(STORAGE_KEY)
    setDays(INITIAL_DAYS)
    setSaveStatus('saved')
    setTimeout(() => setSaveStatus('idle'), 2500)
  }, [])

  return { days, setAndSave, saveStatus, resetDays }
}
