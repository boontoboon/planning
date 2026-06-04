import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { getRecipeById, getItem, flattenIngredients } from '../data/recipes'
import './CalculatorPage.css'

export default function CalculatorPage() {
  const navigate = useNavigate()
  const { bookmarks, toggleBookmark, calcList, updateCalc } = useAppContext()
  const [counts, setCounts] = useState({})

  function getCount(id) { return counts[id] ?? 1 }
  function setCount(id, val) {
    const n = Math.max(1, Number(val) || 1)
    setCounts(prev => ({ ...prev, [id]: n }))
  }

  const totalFlat = {}
  for (const id of calcList) {
    const flat = flattenIngredients(id, getCount(id))
    for (const [matId, cnt] of Object.entries(flat)) {
      totalFlat[matId] = (totalFlat[matId] ?? 0) + cnt
    }
  }

  const hasCalc = calcList.length > 0

  return (
    <div className="calc-page">
      <header className="calc-header">
        <h1 className="calc-title">🧮 계산기 & 북마크</h1>
      </header>

      <div className="calc-body">
        {/* ── 북마크 ── */}
        <section className="calc-section">
          <h2 className="calc-section-title">⭐ 즐겨찾기</h2>
          {bookmarks.length === 0 ? (
            <div className="calc-empty">
              <p>저장된 아이템이 없습니다.</p>
              <p className="calc-empty-sub">조합법 상세 화면에서 ☆ 버튼을 눌러 저장하세요.</p>
            </div>
          ) : (
            <div className="bookmark-list">
              {bookmarks.map(id => {
                const recipe = getRecipeById(id)
                if (!recipe) return null
                return (
                  <div key={id} className="bookmark-item">
                    <button className="bookmark-main" onClick={() => navigate(`/item/${id}`)}>
                      <span className="bookmark-emoji">{recipe.emoji}</span>
                      <div>
                        <p className="bookmark-name">{recipe.name}</p>
                        <p className="bookmark-en">{recipe.nameEn}</p>
                      </div>
                    </button>
                    <div className="bookmark-actions">
                      <button className="bookmark-add-calc" onClick={() => updateCalc(id, 'add')} title="계산기에 추가">+🧮</button>
                      <button className="bookmark-remove"   onClick={() => toggleBookmark(id)} title="즐겨찾기 해제">★</button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        {/* ── 재료 계산기 ── */}
        <section className="calc-section">
          <div className="calc-section-header">
            <h2 className="calc-section-title">📦 재료 계산기</h2>
            {hasCalc && (
              <button className="calc-clear" onClick={() => updateCalc(null, 'clear')}>전체 삭제</button>
            )}
          </div>

          {!hasCalc ? (
            <div className="calc-empty">
              <p>계산할 아이템이 없습니다.</p>
              <p className="calc-empty-sub">조합법 상세 화면 하단의 버튼으로 추가하세요.</p>
            </div>
          ) : (
            <>
              <div className="calc-items">
                {calcList.map(id => {
                  const recipe = getRecipeById(id)
                  if (!recipe) return null
                  return (
                    <div key={id} className="calc-item">
                      <span className="calc-item-emoji">{recipe.emoji}</span>
                      <span className="calc-item-name">{recipe.name}</span>
                      <div className="calc-item-count-wrap">
                        <button className="calc-count-btn" onClick={() => setCount(id, getCount(id) - 1)}>−</button>
                        <input
                          type="number"
                          className="calc-count-input"
                          min="1"
                          value={getCount(id)}
                          onChange={e => setCount(id, e.target.value)}
                        />
                        <button className="calc-count-btn" onClick={() => setCount(id, getCount(id) + 1)}>+</button>
                      </div>
                      <button className="calc-item-remove" onClick={() => updateCalc(id, 'remove')}>✕</button>
                    </div>
                  )
                })}
              </div>

              <div className="calc-result">
                <h3 className="calc-result-title">필요한 원재료 총합</h3>
                <div className="calc-result-list">
                  {Object.entries(totalFlat)
                    .sort(([, a], [, b]) => b - a)
                    .map(([matId, total]) => {
                      const item = getItem(matId)
                      return (
                        <div key={matId} className="calc-result-row">
                          <span className="calc-result-emoji">{item.emoji}</span>
                          <span className="calc-result-name">{item.name}</span>
                          <span className="calc-result-count">×{total}</span>
                        </div>
                      )
                    })}
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  )
}
