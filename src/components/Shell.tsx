import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Bell, BookUser, Briefcase, CalendarClock, ClipboardList, CreditCard, GraduationCap, Settings, KeyRound, LayoutDashboard, Library, LogOut, Menu, MessagesSquare, ShieldAlert, UserCheck, UserCircle, Users, X, Gem, Shield, ArrowLeftRight } from 'lucide-react'
import { Link, navigate, usePath } from '../router'
import { useStore } from '../store'
import { Avatar, PLAN_LABEL, PageSkeleton, cn } from '../ui'

export const Logo = ({ light, small }: { light?: boolean; small?: boolean }) => (
  <div className="flex items-center gap-2.5">
    <div className={cn('flex items-center justify-center rounded-xl bg-gradient-to-b from-[#ffe28a] via-gold-400 to-[#d8981e] font-display text-ink-950 shadow-md shadow-gold-500/30', small ? 'h-8 w-8 text-lg' : 'h-10 w-10 text-xl')}>G</div>
    <div className="leading-none">
      <div className={cn('font-display tracking-wider', small ? 'text-lg' : 'text-xl', light ? 'text-white' : 'text-ink-950')}>GCAP</div>
      <div className={cn('mt-1 text-[10px] font-medium uppercase tracking-[0.2em]', light ? 'text-gold-300' : 'text-gold-600')}>Communauté GCAP11</div>
    </div>
  </div>
)

export interface NavItem { to: string; label: string; icon: ReactNode }
const ic = 18
export const MEMBER_NAV: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={ic} /> },
  { to: '/formations', label: 'Formations', icon: <GraduationCap size={ic} /> },
  { to: '/ressources', label: 'Ressources', icon: <Library size={ic} /> },
  { to: '/annuaire', label: 'Annuaire GCAP', icon: <BookUser size={ic} /> },
  { to: '/communaute', label: 'Communauté', icon: <MessagesSquare size={ic} /> },
  { to: '/consultations', label: 'Consultations', icon: <CalendarClock size={ic} /> },
  { to: '/abonnements', label: 'Abonnements', icon: <Gem size={ic} /> },
  { to: '/profil', label: 'Mon Profil', icon: <UserCircle size={ic} /> },
  { to: '/parametres', label: 'Paramètres', icon: <Settings size={ic} /> },
]
export const ADMIN_NAV: NavItem[] = [
  { to: '/admin', label: 'Overview', icon: <LayoutDashboard size={ic} /> },
  { to: '/admin/participants', label: 'Participants', icon: <ClipboardList size={ic} /> },
  { to: '/admin/membres', label: 'Members', icon: <Users size={ic} /> },
  { to: '/admin/codes', label: 'Activation codes', icon: <KeyRound size={ic} /> },
  { to: '/admin/demandes', label: 'Access requests', icon: <UserCheck size={ic} /> },
  { to: '/admin/ressources', label: 'Resources', icon: <Library size={ic} /> },
  { to: '/admin/formations', label: 'Formations', icon: <GraduationCap size={ic} /> },
  { to: '/admin/abonnements', label: 'Abonnements', icon: <CreditCard size={ic} /> },
  { to: '/admin/consultants', label: 'Consultants', icon: <Briefcase size={ic} /> },
  { to: '/admin/moderation', label: 'Community moderation', icon: <ShieldAlert size={ic} /> },
]

function SidebarContent({ nav, admin, onNav }: { nav: NavItem[]; admin?: boolean; onNav?: () => void }) {
  const path = usePath()
  const { logout, role, requests } = useStore()
  const pending = requests.filter(r => r.status === 'pending').length
  const active = (to: string) => (to === '/admin' ? path === '/admin' : path === to || path.startsWith(to + '/'))
  return (
    <div className="flex h-full flex-col bg-ink-950 text-ink-200">
      <div className="px-5 pb-4 pt-6"><Logo light />{admin && <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 px-3 py-1 text-xs font-medium text-gold-300"><Shield size={12} /> Espace administration</div>}</div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
        {nav.map(n => (
          <Link key={n.to} to={n.to} onClick={onNav}
            className={cn('group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200', active(n.to) ? 'bg-white/10 text-white shadow-inner' : 'text-ink-300 hover:bg-white/5 hover:text-white')}>
            <span className={cn('transition-colors', active(n.to) ? 'text-gold-300' : 'text-ink-400 group-hover:text-gold-300')}>{n.icon}</span>
            <span className="flex-1">{n.label}</span>
            {n.to === '/admin/demandes' && pending > 0 && <span className="rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-bold text-ink-950">{pending}</span>}
          </Link>
        ))}
      </nav>
      <div className="space-y-1 border-t border-white/10 p-3">
        {role === 'admin' && (
          <Link to={admin ? '/dashboard' : '/admin'} onClick={onNav} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink-300 hover:bg-white/5 hover:text-white">
            <ArrowLeftRight size={ic} className="text-ink-400" />{admin ? 'Voir l’espace membre' : 'Retour à l’administration'}
          </Link>
        )}
        <button onClick={() => { logout(); navigate('/') }} className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink-300 hover:bg-white/5 hover:text-white">
          <LogOut size={ic} className="text-ink-400" />Se déconnecter
        </button>
      </div>
    </div>
  )
}

const NOTIFS = [
  { t: 'Nouvelle ressource Premium disponible', d: 'Panorama des financements 2026', n: '/ressources/r8' },
  { t: 'Rappel : consultation le 11 déc. à 10:00', d: 'Me Fatou Ndiaye · 45 min', n: '/consultations' },
  { t: 'Fatoumata Diop a commenté votre échange', d: 'Dans la communauté', n: '/communaute' },
]

function TopBar({ admin, onMenu }: { admin?: boolean; onMenu: () => void }) {
  const { profile, plan, role } = useStore()
  const [bell, setBell] = useState(false)
  const [menu, setMenu] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { logout } = useStore()
  useEffect(() => {
    const h = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) { setBell(false); setMenu(false) } }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-ink-100 bg-ivory/85 px-4 backdrop-blur-md sm:px-8">
      <button onClick={onMenu} aria-label="Ouvrir le menu" className="cursor-pointer rounded-lg p-2 text-ink-700 hover:bg-ink-100 lg:hidden"><Menu size={22} /></button>
      <div className="lg:hidden"><Logo small /></div>
      <div className="flex-1" />
      <div ref={ref} className="flex items-center gap-2 sm:gap-3">
        {!admin && <Link to="/abonnements" className="hidden items-center gap-1.5 rounded-full bg-gold-50 px-3 py-1.5 text-xs font-semibold text-gold-700 ring-1 ring-gold-200 transition hover:bg-gold-100 sm:flex"><Gem size={13} />Membre {PLAN_LABEL[plan]}</Link>}
        <div className="relative">
          <button onClick={() => { setBell(b => !b); setMenu(false) }} aria-label="Notifications" className="relative cursor-pointer rounded-full p-2.5 text-ink-600 hover:bg-ink-100">
            <Bell size={19} />{!admin && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-gold-500 ring-2 ring-ivory" />}
          </button>
          {bell && (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-xl animate-pop">
              <div className="border-b border-ink-100 px-4 py-3 text-sm font-semibold">Notifications</div>
              {(admin ? [{ t: '2 demandes d’accès en attente', d: 'À examiner', n: '/admin/demandes' }, { t: 'Un contenu a été signalé', d: 'Modération communauté', n: '/admin/moderation' }] : NOTIFS).map(n => (
                <Link key={n.t} to={n.n} onClick={() => setBell(false)} className="block border-b border-ink-50 px-4 py-3 last:border-0 hover:bg-ink-50">
                  <div className="text-sm font-medium text-ink-900">{n.t}</div><div className="text-xs text-ink-500">{n.d}</div>
                </Link>
              ))}
            </div>
          )}
        </div>
        <div className="relative">
          <button onClick={() => { setMenu(m => !m); setBell(false) }} className="flex cursor-pointer items-center gap-2.5 rounded-full py-1 pl-1 pr-2 hover:bg-ink-100" aria-label="Menu du compte">
            {role === 'admin' && admin
              ? <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-900 text-gold-300"><Shield size={17} /></div>
              : <Avatar name={profile.fullName} src={profile.photo} hue={profile.hue} size={36} />}
            <span className="hidden text-left leading-tight md:block">
              <span className="block text-sm font-semibold">{admin ? 'Administrateur' : profile.fullName}</span>
              <span className="block text-xs text-ink-500">{admin ? 'admin@gcap11.com' : 'rougatech@gmail.com'}</span>
            </span>
          </button>
          {menu && (
            <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-ink-100 bg-white py-1 shadow-xl animate-pop">
              {!admin && <Link to="/profil" onClick={() => setMenu(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-ink-50"><UserCircle size={16} />Mon profil</Link>}
              {!admin && <Link to="/parametres" onClick={() => setMenu(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-ink-50"><Settings size={16} />Paramètres</Link>}
              <button onClick={() => { logout(); navigate('/') }} className="flex w-full cursor-pointer items-center gap-2 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50"><LogOut size={16} />Se déconnecter</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

/** Cadre commun : sidebar fixe (desktop), tiroir (mobile), barre supérieure, squelette de chargement à chaque changement de page. */
export function Shell({ nav, admin, children }: { nav: NavItem[]; admin?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const path = usePath()
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    setLoading(true); setOpen(false); window.scrollTo(0, 0)
    const t = setTimeout(() => setLoading(false), 320)
    return () => clearTimeout(t)
  }, [path])
  return (
    <div className="min-h-screen">
      <aside className="fixed bottom-0 left-0 top-0 z-30 hidden w-72 lg:block"><SidebarContent nav={nav} admin={admin} /></aside>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(false)} />
          <div className="absolute bottom-0 left-0 top-0 w-72 max-w-[85vw] animate-slide-in">
            <SidebarContent nav={nav} admin={admin} onNav={() => setOpen(false)} />
            <button onClick={() => setOpen(false)} aria-label="Fermer le menu" className="absolute right-3 top-4 cursor-pointer rounded-lg p-1.5 text-ink-300 hover:bg-white/10"><X size={20} /></button>
          </div>
        </div>
      )}
      <div className="lg:pl-72">
        <TopBar admin={admin} onMenu={() => setOpen(true)} />
        <main className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-9">{loading ? <PageSkeleton /> : <div key={path}>{children}</div>}</main>
        <footer className="px-8 pb-8 text-center text-xs text-ink-400">© 2026 GCAP · Communauté GCAP11 · Powered by <a href="https://www.rougatech.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-600 transition hover:text-gold-500">RougaTech</a></footer>
      </div>
    </div>
  )
}
