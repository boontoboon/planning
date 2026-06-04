import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth } from './config'
import { createUserDoc } from './db'

export async function signup(email, password, displayName) {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(cred.user, { displayName })
  // Firestore 문서 생성 실패해도 Auth 계정은 유지 (규칙 미설정 시 대비)
  try {
    await createUserDoc(cred.user, displayName)
  } catch (e) {
    console.warn('users 문서 생성 실패 (Firestore 규칙 확인 필요):', e.message)
  }
  return cred.user
}

export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  return cred.user
}

export function logout() {
  return signOut(auth)
}

export function getAuthErrorMessage(code) {
  const map = {
    'auth/user-not-found':       '이메일 또는 비밀번호가 올바르지 않습니다.',
    'auth/wrong-password':       '이메일 또는 비밀번호가 올바르지 않습니다.',
    'auth/invalid-credential':   '이메일 또는 비밀번호가 올바르지 않습니다.',
    'auth/email-already-in-use': '이미 사용 중인 이메일입니다.',
    'auth/weak-password':        '비밀번호는 6자 이상이어야 합니다.',
    'auth/invalid-email':        '올바른 이메일 형식이 아닙니다.',
    'auth/too-many-requests':    '잠시 후 다시 시도해주세요.',
    'auth/network-request-failed': '네트워크 오류가 발생했습니다.',
  }
  return map[code] ?? '오류가 발생했습니다. 다시 시도해주세요.'
}
