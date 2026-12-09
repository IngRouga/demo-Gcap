import { useEffect } from 'react'
import { navigate, usePath } from './router'
import { useStore } from './store'
import { ADMIN_NAV, MEMBER_NAV, Shell } from './components/Shell'
import Login from './pages/Login'
import Dashboard from './pages/member/Dashboard'
import { CourseDetail, Courses } from './pages/member/Courses'
import { ResourceDetail, Resources } from './pages/member/Resources'
import { Directory, MemberDetail } from './pages/member/Directory'
import Community from './pages/member/Community'
import Consultations from './pages/member/Consultations'
import Subscriptions from './pages/member/Subscriptions'
import { ProfilePage, SettingsPage } from './pages/member/Account'
import { AdminCodes, AdminConsultants, AdminCourses, AdminMembers, AdminModeration, AdminOverview, AdminParticipants, AdminRequests, AdminResources, AdminSubscriptions } from './pages/admin/Admin'
import { EmptyState, Button } from './ui'

function Member({ path }: { path: string }) {
  const [, seg, id] = path.split('/')
  switch (seg) {
    case 'dashboard': return <Dashboard />
    case 'formations': return id ? <CourseDetail id={id} /> : <Courses />
    case 'ressources': return id ? <ResourceDetail id={id} /> : <Resources />
    case 'annuaire': return id ? <MemberDetail id={id} /> : <Directory />
    case 'communaute': return <Community />
    case 'consultations': return <Consultations />
    case 'abonnements': return <Subscriptions />
    case 'profil': return <ProfilePage />
    case 'parametres': return <SettingsPage />
    default: return <EmptyState title="Page introuvable" text="Cette page n’existe pas ou a été déplacée." action={<Button onClick={() => navigate('/dashboard')}>Retour au dashboard</Button>} />
  }
}

function Admin({ path }: { path: string }) {
  switch (path.split('/')[2]) {
    case undefined: case '': return <AdminOverview />
    case 'participants': return <AdminParticipants />
    case 'membres': return <AdminMembers />
    case 'codes': return <AdminCodes />
    case 'demandes': return <AdminRequests />
    case 'ressources': return <AdminResources />
    case 'formations': return <AdminCourses />
    case 'abonnements': return <AdminSubscriptions />
    case 'consultants': return <AdminConsultants />
    case 'moderation': return <AdminModeration />
    default: return <EmptyState title="Page introuvable" action={<Button onClick={() => navigate('/admin')}>Retour à l’administration</Button>} />
  }
}

export default function App() {
  const path = usePath()
  const { role } = useStore()
  const isAdminPath = path === '/admin' || path.startsWith('/admin/')
  const redirect = !role ? (path !== '/' ? '/' : null)
    : path === '/' || path === '/login' ? (role === 'admin' ? '/admin' : '/dashboard')
    : isAdminPath && role !== 'admin' ? '/dashboard' : null
  useEffect(() => { if (redirect) navigate(redirect) }, [redirect])

  if (!role) return <Login />
  if (redirect) return null
  return isAdminPath
    ? <Shell nav={ADMIN_NAV} admin><Admin path={path} /></Shell>
    : <Shell nav={MEMBER_NAV}><Member path={path} /></Shell>
}
