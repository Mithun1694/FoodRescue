import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { INITIAL_DONATIONS, IMPACT_STATS } from '../data/mockData'
import { isFirebaseConfigured, db } from '../firebase'
import { collection, addDoc, updateDoc, doc, onSnapshot, query, orderBy } from 'firebase/firestore'

const DonationContext = createContext(null)

const STORAGE_KEY = 'foodrescue_donations'
const ROLE_KEY = 'foodrescue_role'

function loadLocalDonations() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : INITIAL_DONATIONS
  } catch {
    return INITIAL_DONATIONS
  }
}

function saveLocalDonations(donations) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(donations))
}

export function DonationProvider({ children }) {
  const [donations, setDonations] = useState(loadLocalDonations)
  const [role, setRoleState] = useState(() => localStorage.getItem(ROLE_KEY) || null)
  const [pendingDonation, setPendingDonation] = useState(null)
  const [aiResult, setAiResult] = useState(null)

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return

    const q = query(collection(db, 'donations'), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      if (items.length > 0) setDonations(items)
    })
    return unsub
  }, [])

  useEffect(() => {
    if (!isFirebaseConfigured) saveLocalDonations(donations)
  }, [donations])

  const setRole = useCallback((r) => {
    setRoleState(r)
    localStorage.setItem(ROLE_KEY, r)
  }, [])

  const addDonation = useCallback(async (donation) => {
    const newDonation = {
      ...donation,
      status: 'available',
      createdAt: Date.now(),
      donorName: donation.donorName || 'Anonymous Donor',
      contact: donation.contact || '+91 90000 00000',
    }

    if (isFirebaseConfigured && db) {
      const ref = await addDoc(collection(db, 'donations'), newDonation)
      return { id: ref.id, ...newDonation }
    }

    const item = { ...newDonation, id: `d${Date.now()}` }
    setDonations((prev) => [item, ...prev])
    return item
  }, [])

  const updateDonationStatus = useCallback(async (id, status) => {
    if (isFirebaseConfigured && db) {
      await updateDoc(doc(db, 'donations', id), { status })
      return
    }
    setDonations((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status } : d))
    )
  }, [])

  const acceptDonation = useCallback(
    (id) => updateDonationStatus(id, 'accepted'),
    [updateDonationStatus]
  )

  const stats = {
    mealsRescued: IMPACT_STATS.mealsRescued + donations.filter((d) => d.status === 'distributed').reduce((s, d) => s + d.servings, 0),
    active: donations.filter((d) => d.status === 'available' || d.status === 'accepted').length,
    completed: donations.filter((d) => d.status === 'picked_up' || d.status === 'distributed').length,
    totalDonations: IMPACT_STATS.donations + donations.length,
    foodSavedKg: IMPACT_STATS.foodSavedKg,
    successRate: IMPACT_STATS.successRate,
  }

  return (
    <DonationContext.Provider
      value={{
        donations,
        role,
        setRole,
        addDonation,
        updateDonationStatus,
        acceptDonation,
        pendingDonation,
        setPendingDonation,
        aiResult,
        setAiResult,
        stats,
      }}
    >
      {children}
    </DonationContext.Provider>
  )
}

export function useDonations() {
  const ctx = useContext(DonationContext)
  if (!ctx) throw new Error('useDonations must be used within DonationProvider')
  return ctx
}
