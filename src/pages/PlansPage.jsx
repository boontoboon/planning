import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getUserPlans, deletePlan } from '../firebase/db'
import { logout } from '../firebase/auth'
import { getItem, flattenIngredients } from '../data/recipes'
import './PlansPage.css'

export default function PlansPage() {
  const navigate  = useNavigate()
  const { user }  = useAuth()
  const [plans,    setPlans]    = useState([])
  const [loading,  setLoading]  = useState(true)
  const [expanded, setExpanded] = useState({})

  useEffect(() => {
    if (!user) return
    setLoading(true)
    getUserPlans(user.uid)
      .then(setPlans)
      .finally(() => setLoading(false))
  }, [user])

  async function handleDelete(planId) {
    if (!confirm('플랜을 삭제할까요?')) return
    await deletePlan(planId)
    setPlans(prev => prev.filter(p => p.id !== planId))
  }

  function toggleExpand(id) {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  function calcTotal(items) {
    const total = {}
    for (const { id, count } of items) {
      const flat = flattenIngredients(id, count)
      for (const [matId, cnt] of Object.entries(flat)) {
        total[matId] = (total[matId] ?? 0) + cnt
      }
    }
    return total
  }

  return (
    <div className="plans-page">
      <header className="plans-header">
        <div>
          <h1 className="plans-title">📋 내 플랜</h1>
          <p className="plans-user">👤 {user?.displayName ?? user?.email}</p>
        </div>
        <button className="plans-logout" onClick={logout}>로그아웃</button>
      </header>

      <div className="plans-create-wrap">
        <button className="plans-create-btn" onClick={() => navigate('/plans/create')}>
          + 새 플랜 만들기
        </button>
      </div>

      <div className="plans-body">
        {loading ? (
          <div className="plans-loading">불러오는 중...</div>
        ) : plans.length === 0 ? (
          <div className="plans-empty">
            <p>📭 저장된 플랜이 없습니다.</p>
            <p className="plans-empty-sub">위 버튼으로 첫 번째 플랜을 만들어보세요!</p>
          </div>
        ) : (
          <div className="plan-list">
            {plans.map(plan => {
              const total   = calcTotal(plan.items ?? [])
              const isOpen  = expanded[plan.id]
              const dateStr = plan.createdAt?.toDate
                ? plan.createdAt.toDate().toLocaleDateString('ko-KR')
                : ''

              return (
                <div key={plan.id} className="plan-card">
                  <div className="plan-card-head">
                    <div className="plan-card-info">
                      <h2 className="plan-card-title">{plan.title}</h2>
                      {plan.description && <p className="plan-card-desc">{plan.description}</p>}
                      <p className="plan-card-meta">아이템 {plan.items?.length ?? 0}종 · {dateStr}</p>
                    </div>
                    <button className="plan-card-delete" onClick={() => handleDelete(plan.id)}>🗑️</button>
                  </div>

                  <div className="plan-items-row">
                    {(plan.items ?? []).map(({ id, count }) => {
                      const item = getItem(id)
                      return (
                        <button
                          key={id}
                          className="plan-item-tag"
                          onClick={() => navigate(`/item/${id}`)}
                        >
                          {item.emoji} {item.name} ×{count}
                        </button>
                      )
                    })}
                  </div>

                  <button className="plan-toggle" onClick={() => toggleExpand(plan.id)}>
                    {isOpen ? '▲ 원재료 접기' : '▼ 원재료 총합 보기'}
                  </button>

                  {isOpen && (
                    <div className="plan-raw-list">
                      {Object.entries(total)
                        .sort(([, a], [, b]) => b - a)
                        .map(([matId, cnt]) => {
                          const mat = getItem(matId)
                          return (
                            <div key={matId} className="plan-raw-row">
                              <span>{mat.emoji}</span>
                              <span className="plan-raw-name">{mat.name}</span>
                              <span className="plan-raw-count">×{cnt}</span>
                            </div>
                          )
                        })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
