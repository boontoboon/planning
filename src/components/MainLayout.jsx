import { Outlet, useLocation, useNavigate } from 'react-router-dom'

const TABS = [
  { path: '/',      label: '홈',    icon: '🏠' },
  { path: '/craft', label: '제작대', icon: '⚒️' },
  { path: '/calc',  label: '계산기', icon: '🧮' },
  { path: '/plans', label: '플랜',   icon: '📋' },
]

// 하단 탭 바를 숨길 경로
const HIDE_NAV_PATHS = ['/plans/create']

export default function MainLayout() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const hideNav = HIDE_NAV_PATHS.includes(pathname) || pathname.startsWith('/item/')

  function isActive(path) {
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  return (
    <div className="app">
      <div className="app-content">
        <Outlet />
      </div>

      {!hideNav && (
        <nav className="bottom-nav">
          {TABS.map(t => (
            <button
              key={t.path}
              className={`bottom-nav-btn ${isActive(t.path) ? 'bottom-nav-btn--active' : ''}`}
              onClick={() => navigate(t.path)}
            >
              <span className="bottom-nav-icon">{t.icon}</span>
              <span className="bottom-nav-label">{t.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  )
}
