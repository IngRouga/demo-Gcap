import { createContext, useCallback, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import type { AccessRequest, ActivationCode, AdminMember, Booking, Consultant, Course, Participant, PlanId, Post, Profile, Resource } from './types'
import { ADMIN_MEMBERS, CODES, CONSULTANTS, COURSES, DEMO_PROFILE, PARTICIPANTS, POSTS, REQUESTS, RESOURCES } from './data/mock'

/* Identifiants de démonstration — connexion SIMULÉE, aucune authentification réelle. */
export const DEMO_ACCOUNTS = {
  member: { email: 'rougatech@gmail.com', password: 'GCAP2026' },
  admin: { email: 'admin@gcap11.com', password: 'ADMIN2026' },
}
export type Role = 'member' | 'admin'

const KEY = 'gcap-demo-v1'
interface Persisted { role: Role | null; profile: Profile; plan: PlanId; enrolled: string[] }
const load = (): Persisted => {
  const base: Persisted = { role: null, profile: DEMO_PROFILE, plan: 'standard', enrolled: ['c1'] }
  try { return { ...base, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return base }
}

const SEED_BOOKING: Booking = { id: 'b0', consultantId: 'k1', consultantName: 'Me Fatou Ndiaye', slot: 'Ven. 11 déc. · 10:00', duration: '45 min', price: '60 €', ref: 'GCAP-4821' }

interface Store {
  role: Role | null
  login: (email: string, pw: string) => Role | null
  logout: () => void
  profile: Profile; setProfile: (p: Profile) => void
  plan: PlanId; setPlan: (p: PlanId) => void
  enrolled: string[]; enroll: (id: string) => void
  resources: Resource[]; setResources: Dispatch<SetStateAction<Resource[]>>
  courses: Course[]; setCourses: Dispatch<SetStateAction<Course[]>>
  posts: Post[]; setPosts: Dispatch<SetStateAction<Post[]>>
  consultants: Consultant[]; setConsultants: Dispatch<SetStateAction<Consultant[]>>
  bookings: Booking[]; addBooking: (b: Booking) => void; removeBooking: (id: string) => void
  participants: Participant[]; setParticipants: Dispatch<SetStateAction<Participant[]>>
  codes: ActivationCode[]; setCodes: Dispatch<SetStateAction<ActivationCode[]>>
  requests: AccessRequest[]; setRequests: Dispatch<SetStateAction<AccessRequest[]>>
  adminMembers: AdminMember[]; setAdminMembers: Dispatch<SetStateAction<AdminMember[]>>
  resetDemo: () => void
}
const Ctx = createContext<Store>(null!)
export const useStore = () => useContext(Ctx)

export function StoreProvider({ children }: { children: ReactNode }) {
  const init = load()
  const [role, setRole] = useState<Role | null>(init.role)
  const [profile, setProfileS] = useState(init.profile)
  const [plan, setPlan] = useState(init.plan)
  const [enrolled, setEnrolled] = useState(init.enrolled)
  const [resources, setResources] = useState(RESOURCES)
  const [courses, setCourses] = useState(COURSES)
  const [posts, setPosts] = useState(POSTS)
  const [consultants, setConsultants] = useState(CONSULTANTS)
  const [bookings, setBookings] = useState<Booking[]>([SEED_BOOKING])
  const [participants, setParticipants] = useState(PARTICIPANTS)
  const [codes, setCodes] = useState(CODES)
  const [requests, setRequests] = useState(REQUESTS)
  const [adminMembers, setAdminMembers] = useState(ADMIN_MEMBERS)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify({ role, profile, plan, enrolled })) } catch { /* quota (photo volumineuse) : ignoré */ }
  }, [role, profile, plan, enrolled])

  const login = useCallback((email: string, pw: string): Role | null => {
    const e = email.trim().toLowerCase()
    const r: Role | null = (e === DEMO_ACCOUNTS.member.email || e === 'demo@gcap11.com') && pw === DEMO_ACCOUNTS.member.password ? 'member'
      : e === DEMO_ACCOUNTS.admin.email && pw === DEMO_ACCOUNTS.admin.password ? 'admin' : null
    if (r) setRole(r)
    return r
  }, [])

  const resetDemo = () => {
    localStorage.removeItem(KEY)
    window.location.hash = '/'
    window.location.reload()
  }

  return (
    <Ctx.Provider value={{
      role, login, logout: () => setRole(null),
      profile, setProfile: setProfileS, plan, setPlan,
      enrolled, enroll: id => setEnrolled(e => (e.includes(id) ? e : [...e, id])),
      resources, setResources, courses, setCourses, posts, setPosts, consultants, setConsultants,
      bookings, addBooking: b => setBookings(x => [b, ...x]), removeBooking: id => setBookings(x => x.filter(b => b.id !== id)),
      participants, setParticipants, codes, setCodes, requests, setRequests, adminMembers, setAdminMembers, resetDemo,
    }}>
      {children}
    </Ctx.Provider>
  )
}
