import { createContext, useContext, useEffect, useState } from 'react'
import { isFirebaseConfigured, auth, db } from '../firebase'
import {
  signInWithEmailAndPassword as fbSignInWithEmailAndPassword,
  createUserWithEmailAndPassword as fbCreateUserWithEmailAndPassword,
  onAuthStateChanged as fbOnAuthStateChanged,
  signOut as fbSignOut,
  updateProfile as fbUpdateProfile,
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'

const AuthContext = createContext(null)

const LOCAL_USER_KEY = 'foodrescue_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      const unsub = fbOnAuthStateChanged(auth, async (u) => {
        if (u) {
          // Try to get additional profile (role) from Firestore
          let profile = { uid: u.uid, email: u.email, name: u.displayName || null }
          try {
            if (db) {
              const d = await getDoc(doc(db, 'users', u.uid))
              if (d.exists()) {
                profile = { ...profile, ...d.data() }
              }
            }
          } catch (e) {
            // ignore
          }
          setUser(profile)
          localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(profile))
        } else {
          setUser(null)
          localStorage.removeItem(LOCAL_USER_KEY)
        }
        setLoading(false)
      })
      return unsub
    } else {
      // Local fallback
      const stored = localStorage.getItem(LOCAL_USER_KEY)
      if (stored) setUser(JSON.parse(stored))
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    if (isFirebaseConfigured && auth) {
      const cred = await fbSignInWithEmailAndPassword(auth, email, password)
      // onAuthStateChanged will populate user
      return { ok: true }
    }
    // Local fallback: load stored users from localStorage (simple)
    const users = JSON.parse(localStorage.getItem('foodrescue_users') || '[]')
    const found = users.find((u) => u.email === email && u.password === password)
    if (found) {
      const profile = { uid: found.id, email: found.email, name: found.name, role: found.role }
      setUser(profile)
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(profile))
      return { ok: true }
    }
    throw new Error('Invalid credentials')
  }

  const signup = async (email, password, name, role) => {
    if (isFirebaseConfigured && auth && db) {
      const userCred = await fbCreateUserWithEmailAndPassword(auth, email, password)
      // Update displayName
      await fbUpdateProfile(userCred.user, { displayName: name })
      // Save role and name to Firestore users collection
      await setDoc(doc(db, 'users', userCred.user.uid), { name, role, email })
      // onAuthStateChanged will update user state
      return { ok: true }
    }

    // Local fallback: save to local users array
    const users = JSON.parse(localStorage.getItem('foodrescue_users') || '[]')
    const id = `local_${Date.now()}`
    users.push({ id, email, password, name, role })
    localStorage.setItem('foodrescue_users', JSON.stringify(users))
    const profile = { uid: id, email, name, role }
    setUser(profile)
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(profile))
    return { ok: true }
  }

  const logout = async () => {
    if (isFirebaseConfigured && auth) {
      await fbSignOut(auth)
    }
    setUser(null)
    localStorage.removeItem(LOCAL_USER_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
