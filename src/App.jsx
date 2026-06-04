import { Routes, Route, Navigate } from 'react-router-dom'

import ProtectedRoute   from './components/ProtectedRoute'
import MainLayout       from './components/MainLayout'

import HomePage         from './pages/HomePage'
import CraftPage        from './pages/CraftPage'
import CalculatorPage   from './pages/CalculatorPage'
import DetailPage       from './pages/DetailPage'
import PlansPage        from './pages/PlansPage'
import CreatePlanPage   from './pages/CreatePlanPage'
import LoginPage        from './pages/LoginPage'
import SignupPage       from './pages/SignupPage'

import './App.css'

export default function App() {
  return (
    <Routes>
      {/* ── 인증 화면 ── */}
      <Route path="/login"  element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* ── 보호 라우트 (로그인 필요) ── */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/"              element={<HomePage />} />
          <Route path="/craft"         element={<CraftPage />} />
          <Route path="/calc"          element={<CalculatorPage />} />
          <Route path="/item/:id"      element={<DetailPage />} />
          <Route path="/plans"         element={<PlansPage />} />
          <Route path="/plans/create"  element={<CreatePlanPage />} />
        </Route>
      </Route>

      {/* ── 미매칭 → 홈 ── */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
