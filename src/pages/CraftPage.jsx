import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { recipes, getItem } from '../data/recipes'
import { categories } from '../data/categories'
import './CraftPage.css'

export default function CraftPage() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('tools')

  const filtered = useMemo(
    () => recipes.filter(r => r.category === activeCategory),
    [activeCategory]
  )

  return (
    <div className="craft-page">
      <header className="craft-header">
        <h1 className="craft-title">⚒️ 제작대</h1>
        <p className="craft-subtitle">카테고리별 조합법 한눈에 보기</p>
      </header>

      <div className="craft-tabs-wrap">
        <div className="craft-tabs">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`craft-tab ${activeCategory === cat.id ? 'craft-tab--active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="craft-list">
        {filtered.length === 0 ? (
          <div className="craft-empty">준비 중인 레시피입니다.</div>
        ) : (
          filtered.map(recipe => (
            <button
              key={recipe.id}
              className="recipe-card"
              onClick={() => navigate(`/item/${recipe.id}`)}
            >
              <div className="recipe-card-info">
                <span className="recipe-card-emoji">{recipe.emoji}</span>
                <div>
                  <p className="recipe-card-name">{recipe.name}</p>
                  <p className="recipe-card-en">{recipe.nameEn}</p>
                </div>
                {recipe.output.count > 1 && (
                  <span className="recipe-card-output">×{recipe.output.count}</span>
                )}
              </div>
              <div className="mini-craft-area">
                <div className="mini-grid">
                  {recipe.grid.flat().map((cell, i) => (
                    <div key={i} className={`mini-cell ${cell ? 'mini-cell--filled' : ''}`}>
                      {cell && <span className="mini-cell-emoji">{getItem(cell).emoji}</span>}
                    </div>
                  ))}
                </div>
                <span className="mini-arrow">→</span>
                <div className="mini-output">
                  <span className="mini-cell-emoji">{recipe.emoji}</span>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
