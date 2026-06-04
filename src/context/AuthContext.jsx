import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase/config'
import { getUserDoc, createUserDoc } from '../firebase/db'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(undefined) // undefined = 로딩중
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async u => {
      if (u) {
        // users/{uid} 문서 없으면 자동 생성 (규칙 설정 후 첫 로그인 대비)
        try {
          const doc = await getUserDoc(u.uid)
          if (!doc) await createUserDoc(u, u.displayName ?? '')
        } catch (e) {
          console.warn('users 문서 확인 실패:', e.message)
        }
      }
      setUser(u)
      setLoading(false)
    })
    return unsub
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
