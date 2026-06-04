import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

const STORAGE_KEY = 'cdx-bookmarks'

function loadBookmarks() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') }
  catch { return [] }
}

export function AppProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(loadBookmarks)
  const [calcList,  setCalcList]  = useState([])

  function toggleBookmark(id) {
    setBookmarks(prev => {
      const next = prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  function updateCalc(id, action) {
    if (action === 'add')    setCalcList(prev => prev.includes(id) ? prev : [...prev, id])
    if (action === 'remove') setCalcList(prev => prev.filter(c => c !== id))
    if (action === 'clear')  setCalcList([])
  }

  return (
    <AppContext.Provider value={{ bookmarks, toggleBookmark, calcList, updateCalc }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  return useContext(AppContext)
}
