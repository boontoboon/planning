import {
  doc, setDoc, getDoc,
  collection, addDoc, getDocs, deleteDoc, updateDoc,
  query, where, orderBy, serverTimestamp,
} from 'firebase/firestore'
import { db } from './config'

// ── Collection 이름 상수 ──────────────────────────
export const COL_USERS = 'users'
export const COL_PLANS = 'plans'

// ════════════════════════════════════════════════
//  users
// ════════════════════════════════════════════════

/** 회원가입 시 users/{uid} 문서 생성 */
export async function createUserDoc(user, displayName) {
  await setDoc(doc(db, COL_USERS, user.uid), {
    uid:         user.uid,
    email:       user.email,
    displayName: displayName,
    createdAt:   serverTimestamp(),
  })
}

/** users/{uid} 단건 조회 */
export async function getUserDoc(uid) {
  const snap = await getDoc(doc(db, COL_USERS, uid))
  return snap.exists() ? snap.data() : null
}

// ════════════════════════════════════════════════
//  plans
// ════════════════════════════════════════════════

/**
 * 플랜 생성
 * @param {string} uid
 * @param {{ title, description, items }} data
 *   items: [{ id: string, count: number }]
 */
export async function createPlan(uid, { title, description, items }) {
  const ref = await addDoc(collection(db, COL_PLANS), {
    uid,
    title:       title.trim(),
    description: description.trim(),
    items,
    createdAt:   serverTimestamp(),
    updatedAt:   serverTimestamp(),
  })
  return ref.id
}

/** 특정 사용자의 플랜 목록 (최신순) — JS 정렬로 복합 인덱스 불필요 */
export async function getUserPlans(uid) {
  const q = query(
    collection(db, COL_PLANS),
    where('uid', '==', uid)
  )
  const snap = await getDocs(q)
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0))
}

/** 플랜 단건 조회 */
export async function getPlan(planId) {
  const snap = await getDoc(doc(db, COL_PLANS, planId))
  return snap.exists() ? { id: snap.id, ...snap.data() } : null
}

/** 플랜 수정 */
export async function updatePlan(planId, data) {
  await updateDoc(doc(db, COL_PLANS, planId), {
    ...data,
    updatedAt: serverTimestamp(),
  })
}

/** 플랜 삭제 */
export async function deletePlan(planId) {
  await deleteDoc(doc(db, COL_PLANS, planId))
}
