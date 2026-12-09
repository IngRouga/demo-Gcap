import type { ReactNode } from 'react'
import { ArrowRight, BadgeCheck, ClipboardList, KeyRound, UserCheck } from 'lucide-react'
import { Badge, Card, cn } from '../../ui'

export const Table = ({ head, children, empty }: { head: string[]; children: ReactNode; empty?: boolean }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[40rem] text-sm">
      <thead><tr className="border-b border-ink-100 bg-ink-50/60 text-left text-xs uppercase tracking-wide text-ink-500">{head.map(h => <th key={h} className="whitespace-nowrap px-4 py-3 font-semibold first:pl-5 last:pr-5">{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-ink-100 [&_td]:px-4 [&_td]:py-3.5 [&_td:first-child]:pl-5 [&_td:last-child]:pr-5 [&_tr:hover]:bg-ink-50/40">{children}</tbody>
    </table>
    {empty && <p className="px-5 py-10 text-center text-sm text-ink-400">Aucun élément à afficher.</p>}
  </div>
)

export const statusTone = (s: string): 'green' | 'amber' | 'red' | 'neutral' | 'blue' | 'violet' =>
  ({ Officiel: 'green', Activé: 'green', Actif: 'green', Utilisé: 'blue', Invité: 'blue', 'Code envoyé': 'amber', 'Non utilisé': 'amber', 'Liste d’attente': 'neutral', 'Non activé': 'neutral', Suspendu: 'red', Expiré: 'red' } as const)[s as 'Officiel'] ?? 'neutral'

export const StatusBadge = ({ s }: { s: string }) => <Badge tone={statusTone(s)}>{s}</Badge>

/** Schéma du système d'inscription hybride : A) liste officielle → B) code d'activation → C) approbation manuelle. */
export function AccessFlow() {
  const steps = [
    { k: 'A', icon: <ClipboardList size={20} />, t: 'Liste officielle', d: 'Le participant figure dans la liste GCAP11 importée par l’équipe.', ex: <Badge tone="green"><BadgeCheck size={11} />Participant approuvé</Badge> },
    { k: 'B', icon: <KeyRound size={20} />, t: 'Code d’activation unique', d: 'Un code à usage unique est envoyé au participant pour créer son compte.', ex: <span className="flex flex-wrap gap-1.5"><Badge tone="amber">Code non utilisé</Badge><Badge tone="blue">Code utilisé</Badge></span> },
    { k: 'C', icon: <UserCheck size={20} />, t: 'Validation manuelle', d: 'Hors liste ou sans code : la demande est examinée par un administrateur.', ex: <span className="flex flex-wrap gap-1.5"><Badge tone="amber">Demande en attente</Badge><Badge tone="red">Demande rejetée</Badge></span> },
  ]
  return (
    <Card className="mb-6 p-5">
      <h2 className="mb-1 font-display text-lg font-semibold">Parcours d’inscription hybride</h2>
      <p className="mb-4 text-sm text-ink-500">Trois barrières complémentaires pour garder une communauté privée et qualifiée.</p>
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
        {steps.map((s, i) => (
          <div key={s.k} className="contents">
            <div className="rounded-2xl border border-ink-100 bg-ink-50/50 p-4"><div className="mb-2 flex items-center gap-2.5"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-gold-300">{s.icon}</span><span className="font-semibold"><span className="mr-1 text-gold-600">{s.k}.</span>{s.t}</span></div><p className="mb-3 text-xs text-ink-600">{s.d}</p>{s.ex}</div>
            {i < 2 && <div className="hidden items-center text-ink-300 lg:flex"><ArrowRight size={20} /></div>}
          </div>
        ))}
      </div>
    </Card>
  )
}

export const Bars = ({ data, className }: { data: { m: string; v: number }[]; className?: string }) => {
  const max = Math.max(...data.map(d => d.v))
  return (
    <div className={cn('flex h-44 items-end gap-3', className)}>
      {data.map(d => (
        <div key={d.m} className="flex flex-1 flex-col items-center gap-2">
          <span className="text-xs font-semibold text-ink-700">{d.v}</span>
          <div className="w-full rounded-t-lg bg-gradient-to-t from-ink-900 to-ink-600 transition-all duration-700 hover:from-gold-500 hover:to-gold-300" style={{ height: `${(d.v / max) * 100}%`, minHeight: 6 }} />
          <span className="text-xs text-ink-500">{d.m}</span>
        </div>
      ))}
    </div>
  )
}
