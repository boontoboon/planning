import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { createPlan } from '../firebase/db'
import { searchRecipes, getItem } from '../data/recipes'
import './CreatePlanPage.css'

const STEPS = ['기본 정보', '아이템 추가', '확인 및 저장']

export default function CreatePlanPage() {
  const navigate  = useNavigate()
  const { user }  = useAuth()

  const [step,        setStep]        = useState(0)
  const [title,       setTitle]       = useState('')
  const [description, setDescription] = useState('')
  const [items,       setItems]       = useState([])
  const [query,       setQuery]       = useState('')
  const [error,       setError]       = useState('')
  const [saving,      setSaving]      = useState(false)

  const searchResults = query.trim()
    ? searchRecipes(query).filter(r => !items.find(i => i.id === r.id)).slice(0, 12)
    : []

  function addItem(id)    { setItems(prev => [...prev, { id, count: 1 }]); setQuery('') }
  function removeItem(id) { setItems(prev => prev.filter(i => i.id !== id)) }
  function setCount(id, val) {
    const n = Math.max(1, Number(val) || 1)
    setItems(prev => prev.map(i => i.id === id ? { ...i, count: n } : i))
  }

  function goNext() {
    if (step === 0 && !title.trim())   { setError('플랜 이름을 입력해주세요.'); return }
    if (step === 1 && items.length === 0) { setError('아이템을 1개 이상 추가해주세요.'); return }
    setError('')
    setStep(s => s + 1)
  }

  async function handleSave() {
    setSaving(true)
    setError('')
    try {
      await createPlan(user.uid, { title, description, items })
      navigate('/plans')
    } catch {
      setError('저장 중 오류가 발생했습니다.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="create-page">
      <header className="create-header">
        <button className="create-back" onClick={() => navigate('/plans')}>← 뒤로</button>
        <span className="create-header-title">새 플랜 만들기</span>
        <span />
      </header>

      {/* 스텝 인디케이터 */}
      <div className="step-indicator">
        {STEPS.map((label, i) => (
          <div key={i} className={`step-item ${i <= step ? 'step-item--done' : ''} ${i === step ? 'step-item--active' : ''}`}>
            <div className="step-circle">{i < step ? '✓' : i + 1}</div>
            <span className="step-label">{label}</span>
            {i < STEPS.length - 1 && <div className="step-line" />}
          </div>
        ))}
      </div>

      <div className="create-body">
        {/* STEP 0 */}
        {step === 0 && (
          <div className="create-step">
            <div className="create-field">
              <label className="create-label">플랜 이름 *</label>
              <input
                className="create-input"
                placeholder="예: 네더 요새 건설 자재"
                value={title}
                onChange={e => { setTitle(e.target.value); setError('') }}
                maxLength={40}
              />
              <span className="create-char-count">{title.length}/40</span>
            </div>
            <div className="create-field">
              <label className="create-label">설명 (선택)</label>
              <textarea
                className="create-input create-textarea"
                placeholder="어떤 플랜인지 간단히 설명해보세요"
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={3}
                maxLength={100}
              />
              <span className="create-char-count">{description.length}/100</span>
            </div>
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <div className="create-step">
            <div className="create-field">
              <label className="create-label">아이템 검색</label>
              <input
                className="create-input"
                placeholder="🔍 아이템 이름 또는 초성"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </div>

            {searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map(r => (
                  <button key={r.id} className="search-result-item" onClick={() => addItem(r.id)}>
                    <span>{r.emoji}</span>
                    <span className="search-result-name">{r.name}</span>
                    <span className="search-result-add">+ 추가</span>
                  </button>
                ))}
              </div>
            )}

            {items.length > 0 && (
              <div className="added-items">
                <p className="added-items-title">추가된 아이템 ({items.length})</p>
                {items.map(({ id, count }) => {
                  const item = getItem(id)
                  return (
                    <div key={id} className="added-item-row">
                      <span className="added-item-emoji">{item.emoji}</span>
                      <span className="added-item-name">{item.name}</span>
                      <div className="added-item-count">
                        <button className="count-btn" onClick={() => setCount(id, count - 1)}>−</button>
                        <input
                          type="number"
                          className="count-input"
                          min="1"
                          value={count}
                          onChange={e => setCount(id, e.target.value)}
                        />
                        <button className="count-btn" onClick={() => setCount(id, count + 1)}>+</button>
                      </div>
                      <button className="added-item-remove" onClick={() => removeItem(id)}>✕</button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="create-step">
            <div className="confirm-card">
              <h2 className="confirm-title">{title}</h2>
              {description && <p className="confirm-desc">{description}</p>}
              <div className="confirm-items">
                {items.map(({ id, count }) => {
                  const item = getItem(id)
                  return (
                    <div key={id} className="confirm-item-row">
                      <span>{item.emoji}</span>
                      <span className="confirm-item-name">{item.name}</span>
                      <span className="confirm-item-count">×{count}</span>
                    </div>
                  )
                })}
              </div>
            </div>
            <p className="confirm-notice">
              위 내용으로 Firestore <code>plans</code> 컬렉션에 저장됩니다.
            </p>
          </div>
        )}

        {error && <p className="create-error">{error}</p>}
      </div>

      <div className="create-footer">
        {step > 0 && (
          <button className="create-btn-secondary" onClick={() => setStep(s => s - 1)}>이전</button>
        )}
        {step < 2 ? (
          <button className="create-btn-primary" onClick={goNext}>다음</button>
        ) : (
          <button className="create-btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? '저장 중...' : '💾 저장하기'}
          </button>
        )}
      </div>
    </div>
  )
}
