import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { recipes, searchRecipes, popularIds } from '../data/recipes'
import { categories } from '../data/categories'
import './HomePage.css'

export default function HomePage() {
  const navigate = useNavigate()
  const [query,          setQuery]          = useState('')
  const [activeCategory, setActiveCategory] = useState(null)

  const popularItems = useMemo(
    () => popularIds.map(id => recipes.find(r => r.id === id)).filter(Boolean),
    []
  )

  const results = useMemo(
    () => searchRecipes(query, activeCategory),
    [query, activeCategory]
  )

  const isFiltering = query.trim() !== '' || activeCategory !== null

  function toggleCategory(id) {
    setActiveCategory(prev => (prev === id ? null : id))
    setQuery('')
  }

  return (
    <div className="home-page">
      <header className="home-header">
        <h1 className="home-logo">CRAFTDEX</h1>
        <span className="home-logo-sub">조합법 사전</span>
      </header>

      <div className="home-search-wrap">
        <div className="home-search-inner">
          <span className="home-search-icon">🔍</span>
          <input
            className="home-search-input"
            placeholder="아이템 이름이나 초성을 입력하세요"
            value={query}
            onChange={e => { setQuery(e.target.value); setActiveCategory(null) }}
          />
          {query && (
            <button className="home-search-clear" onClick={() => setQuery('')}>✕</button>
          )}
        </div>
      </div>

      <div className="home-body">
        {!isFiltering && (
          <section className="home-section">
            <h2 className="home-section-title">🔥 인기 조합법</h2>
            <div className="popular-scroll">
              {popularItems.map(item => (
                <button
                  key={item.id}
                  className="popular-tag"
                  onClick={() => navigate(`/item/${item.id}`)}
                >
                  {item.emoji} {item.name}
                </button>
              ))}
            </div>
          </section>
        )}

        {!query && (
          <section className="home-section">
            <h2 className="home-section-title">카테고리</h2>
            <div className="category-grid">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  className={`category-btn ${activeCategory === cat.id ? 'category-btn--active' : ''}`}
                  onClick={() => toggleCategory(cat.id)}
                >
                  <span className="category-emoji">{cat.emoji}</span>
                  <span className="category-name">{cat.name}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="home-section">
          <h2 className="home-section-title">
            {isFiltering ? `검색 결과 ${results.length}개` : `전체 아이템 ${results.length}개`}
          </h2>
          {results.length === 0 ? (
            <div className="home-empty">
              <p>😕 검색 결과가 없습니다</p>
              <p className="home-empty-sub">다른 이름이나 초성으로 검색해보세요</p>
            </div>
          ) : (
            <div className="item-grid">
              {results.map(item => (
                <button
                  key={item.id}
                  className="item-card"
                  onClick={() => navigate(`/item/${item.id}`)}
                >
                  <span className="item-card-emoji">{item.emoji}</span>
                  <span className="item-card-name">{item.name}</span>
                  <span className="item-card-output">
                    {item.output.count > 1 ? `×${item.output.count}` : ''}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
