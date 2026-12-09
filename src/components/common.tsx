import { BookOpen, FileText, GraduationCap, MonitorPlay, Video, Lock, ArrowRight, Gem } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Access, PlanId, ResourceType } from '../types'
import { Button } from '../ui'
import { navigate } from '../router'

export const TYPE_META: Record<ResourceType, { label: string; icon: ReactNode }> = {
  video: { label: 'Vidéo', icon: <Video /> },
  pdf: { label: 'Document PDF', icon: <FileText /> },
  replay: { label: 'Replay de conférence', icon: <MonitorPlay /> },
  guide: { label: 'Guide', icon: <BookOpen /> },
  edu: { label: 'Contenu pédagogique', icon: <GraduationCap /> },
}

export const fmtDate = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })

export function StatCard({ icon, label, value, hint, tone = 'ink' }: { icon: ReactNode; label: string; value: ReactNode; hint?: string; tone?: 'ink' | 'gold' | 'green' | 'violet' }) {
  const t = { ink: 'bg-ink-50 text-ink-700', gold: 'bg-gold-50 text-gold-600', green: 'bg-emerald-50 text-emerald-600', violet: 'bg-violet-50 text-violet-600' }[tone]
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-[0_1px_2px_rgba(15,31,64,0.04)] transition hover:shadow-md">
      <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${t}`}>{icon}</div>
      <div className="font-display text-3xl font-semibold text-ink-950">{value}</div>
      <div className="text-sm font-medium text-ink-600">{label}</div>
      {hint && <div className="mt-0.5 text-xs text-ink-400">{hint}</div>}
    </div>
  )
}

/** Panneau « accès restreint » commun aux ressources / formations / consultations. */
export function LockedNotice({ access, plan }: { access: Access; plan: PlanId }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl bg-ink-950/90 px-6 py-8 text-center text-white backdrop-blur">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/20 text-gold-300"><Lock size={22} /></div>
      <div className="font-display text-xl font-semibold">Contenu réservé aux membres {access === 'vip' ? 'VIP' : 'Premium'}</div>
      <p className="max-w-sm text-sm text-ink-200">Votre formule actuelle ({plan === 'standard' ? 'Standard' : 'Premium'}) ne donne pas accès à ce contenu. Découvrez les formules pour le débloquer.</p>
      <Button variant="gold" onClick={() => navigate('/abonnements')}><Gem size={15} />Voir les formules<ArrowRight size={15} /></Button>
    </div>
  )
}
