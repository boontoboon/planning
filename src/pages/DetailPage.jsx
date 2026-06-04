import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getRecipeById, getItem, flattenIngredients } from '../data/recipes'
import { useAppContext } from '../context/AppContext'
import './DetailPage.css'

export default function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { bookmarks, toggleBookmark, updateCalc } = useAppContext()

  const recipe   = getRecipeById(id)
  const [expanded, setExpanded] = useState({})

  if (!recipe) return (
    <div className="detail-page">
      <header className="detail-header">
        <button className="detail-back" onClick={() => navigate(-1)}>← 뒤로</button>
      </header>
      <div className="detail-empty">레시피를 찾을 수 없습니다.</div>
    </div>
  )

  const isBookmarked = bookmarks.includes(id)

  function toggleExpand(itemId) {
    setExpanded(prev => ({ ...prev, [itemId]: !prev[itemId] }))
  }

  function handleAddToCalc() {
    updateCalc(id, 'add')
    navigate('/calc')
  }

  return (
    <div className="detail-page">
      <header className="detail-header">
        <button className="detail-back" onClick={() => navigate(-1)}>← 뒤로</button>
        <span className="detail-header-title">아이템 상세</span>
        <button
          className={`detail-bookmark ${isBookmarked ? 'detail-bookmark--active' : ''}`}
          onClick={() => toggleBookmark(id)}
        >
          {isBookmarked ? '★' : '☆'}
        </button>
      </header>

      <div className="detail-body">
        <div className="detail-hero">
          <span className="detail-hero-emoji">{recipe.emoji}</span>
          <h1 className="detail-hero-name">{recipe.name}</h1>
          <p className="detail-hero-en">{recipe.nameEn}</p>
        </div>

        <section className="detail-section">
          <h2 className="detail-section-title">조합법</h2>
          <div className="craft-area">
            <div className="craft-grid">
              {recipe.grid.flat().map((cell, i) => (
                <div key={i} className={`craft-cell ${cell ? 'craft-cell--filled' : ''}`}>
                  {cell && (
                    <>
                      <span className="craft-cell-emoji">{getItem(cell).emoji}</span>
                      <span className="craft-cell-label">{getItem(cell).name.slice(0, 4)}</span>
                    </>
                  )}
                </div>
              ))}
            </div>
            <div className="craft-arrow">⇒</div>
            <div className="craft-output">
              <div className="craft-cell craft-cell--filled craft-cell--output">
                <span className="craft-cell-emoji">{recipe.emoji}</span>
                {recipe.output.count > 1 && (
                  <span className="craft-output-count">×{recipe.output.count}</span>
                )}
              </div>
              <span className="craft-output-name">{recipe.name}</span>
            </div>
          </div>
        </section>

        <section className="detail-section">
          <h2 className="detail-section-title">필요 재료</h2>
          <div className="ingredient-list">
            {recipe.ingredients.map(ing => {
              const item      = getItem(ing.id)
              const subRecipe = getRecipeById(ing.id)
              const isOpen    = expanded[ing.id]

              return (
                <div key={ing.id} className="ingredient-item">
                  <div className="ingredient-row">
                    <span className="ingredient-emoji">{item.emoji}</span>
                    <span className="ingredient-name">{item.name}</span>
                    <span className="ingredient-count">×{ing.count}</span>
                    {subRecipe && (
                      <button className="ingredient-expand" onClick={() => toggleExpand(ing.id)}>
                        {isOpen ? '▲ 접기' : '▼ 하위 재료'}
                      </button>
                    )}
                  </div>
                  {isOpen && subRecipe && (
                    <div className="sub-ingredient-list">
                      <div className="sub-ingredient-header">
                        <span className="sub-craft-arrow">↳</span>
                        <span>{item.name} 1개를 만들려면:</span>
                      </div>
                      {subRecipe.ingredients.map(sub => {
                        const subItem = getItem(sub.id)
                        return (
                          <div key={sub.id} className="sub-ingredient-row">
                            <span className="ingredient-emoji">{subItem.emoji}</span>
                            <span className="ingredient-name">{subItem.name}</span>
                            <span className="ingredient-count">×{sub.count}</span>
                            <span className="sub-ingredient-note">({subRecipe.output.count}개 생산)</span>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <section className="detail-section">
          <h2 className="detail-section-title">원재료 요약 (1개 기준)</h2>
          <div className="raw-list">
            {Object.entries(flattenIngredients(id, 1)).map(([matId, count]) => {
              const item = getItem(matId)
              return (
                <div key={matId} className="raw-row">
                  <span className="ingredient-emoji">{item.emoji}</span>
                  <span className="ingredient-name">{item.name}</span>
                  <span className="ingredient-count">×{count}</span>
                </div>
              )
            })}
          </div>
        </section>
      </div>

      <div className="detail-cta">
        <button className="detail-cta-btn" onClick={handleAddToCalc}>
          🧮 재료 계산기에 추가
        </button>
      </div>
    </div>
  )
}
