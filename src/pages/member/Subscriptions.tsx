import { useState } from 'react'
import { Check, Crown, Gem, Minus, Tag, Users, X } from 'lucide-react'
import { PLANS } from '../../data/mock'
import { useStore } from '../../store'
import { Badge, Button, Card, Input, Modal, PageHeader, PLAN_LABEL, SuccessPanel, cn } from '../../ui'
import type { PlanId } from '../../types'

const COMPARE: [string, boolean | string, boolean | string, boolean | string][] = [
  ['Ressources GCAP de base', true, true, true],
  ['Annuaire des membres', true, true, true],
  ['Communauté', true, true, true],
  ['Ressources Premium', false, true, true],
  ['Formations en ligne', false, 'Sélection', 'Toutes'],
  ['Formations exclusives', false, false, true],
  ['Contenus VIP', false, false, true],
  ['Consultations prioritaires', false, false, true],
]
const Cell = ({ v }: { v: boolean | string }) => v === true ? <Check size={18} className="mx-auto text-emerald-500" /> : v === false ? <Minus size={16} className="mx-auto text-ink-200" /> : <span className="text-xs font-medium text-ink-700">{v}</span>
const ICON = { standard: <Users size={20} />, premium: <Gem size={20} />, vip: <Crown size={20} /> }
const CODES: Record<string, string> = { GCAP11: 'Code reconnu : 1 mois offert sur la formule choisie.', BIENVENUE: 'Code reconnu : −20 % sur la première période.' }

export default function Subscriptions() {
  const { plan, setPlan } = useStore()
  const [target, setTarget] = useState<PlanId | null>(null)
  const [done, setDone] = useState<PlanId | null>(null)
  const [code, setCode] = useState('')
  const [codeMsg, setCodeMsg] = useState<{ ok: boolean; t: string } | null>(null)

  const apply = () => {
    const m = CODES[code.trim().toUpperCase()]
    setCodeMsg(m ? { ok: true, t: m } : { ok: false, t: 'Code non reconnu.' })
  }
  const select = (id: PlanId) => { if (id !== plan) setTarget(id) }
  const confirm = () => { setPlan(target!); setDone(target); setTarget(null) }

  return (
    <>
      <PageHeader eyebrow="Formules" title="Abonnements" subtitle="Choisissez la formule qui accompagne votre projet. Tarifs à définir." />
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map(p => {
          const current = p.id === plan
          return (
            <div key={p.id} className={cn('relative flex flex-col rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl', p.highlight ? 'border-gold-400 bg-ink-950 text-white shadow-xl shadow-ink-900/15' : 'border-ink-100 bg-white', current && !p.highlight && 'ring-2 ring-gold-400')}>
              {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">Le plus choisi</div>}
              <div className={cn('mb-4 flex h-11 w-11 items-center justify-center rounded-xl', p.highlight ? 'bg-gold-400/20 text-gold-300' : 'bg-gold-50 text-gold-600')}>{ICON[p.id]}</div>
              <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
              <p className={cn('mt-1 text-sm', p.highlight ? 'text-ink-200' : 'text-ink-500')}>{p.tagline}</p>
              <div className="mt-5"><div className="font-display text-3xl font-semibold">À définir</div></div>
              <ul className="mt-6 flex-1 space-y-3 text-sm">{p.features.map(f => <li key={f} className="flex gap-2.5"><Check size={16} className={cn('mt-0.5 shrink-0', p.highlight ? 'text-gold-300' : 'text-emerald-500')} />{f}</li>)}</ul>
              <Button className="mt-7 w-full" size="lg" variant={current ? 'outline' : p.highlight ? 'gold' : 'primary'} disabled={current} onClick={() => select(p.id)}>{current ? <><Check size={16} />Formule actuelle</> : 'Choisir cette formule'}</Button>
            </div>
          )
        })}
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-[1fr_22rem]">
        <Card className="overflow-hidden">
          <div className="border-b border-ink-100 p-5"><h2 className="font-display text-xl font-semibold">Comparer les formules</h2></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[34rem] text-sm">
            <thead><tr className="bg-ink-50/60 text-xs uppercase tracking-wide text-ink-500"><th className="px-5 py-3 text-left font-semibold">Avantage</th>{(['standard', 'premium', 'vip'] as PlanId[]).map(id => <th key={id} className={cn('px-4 py-3 text-center font-semibold', id === plan && 'text-gold-600')}>{PLAN_LABEL[id]}{id === plan && <div className="text-[10px] normal-case">(actuelle)</div>}</th>)}</tr></thead>
            <tbody className="divide-y divide-ink-100">{COMPARE.map(([l, a, b, c]) => <tr key={l} className="hover:bg-ink-50/40"><td className="px-5 py-3.5 font-medium text-ink-800">{l}</td><td className="px-4 py-3.5 text-center"><Cell v={a} /></td><td className="px-4 py-3.5 text-center"><Cell v={b} /></td><td className="px-4 py-3.5 text-center"><Cell v={c} /></td></tr>)}</tbody>
          </table></div>
        </Card>
        <Card className="h-fit p-6">
          <h2 className="mb-1 flex items-center gap-2 font-display text-xl font-semibold"><Tag size={18} className="text-gold-500" />Code promotionnel</h2>
          <p className="mb-4 text-sm text-ink-500">Saisissez votre code pour bénéficier d’une remise.</p>
          <div className="flex gap-2"><Input value={code} onChange={e => { setCode(e.target.value); setCodeMsg(null) }} placeholder="Ex. GCAP11" onKeyDown={e => e.key === 'Enter' && apply()} /><Button onClick={apply} disabled={!code.trim()}>Appliquer</Button></div>
          {codeMsg && <p className={cn('mt-3 flex items-start gap-2 rounded-xl px-3 py-2.5 text-sm animate-fade-in', codeMsg.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700')}>{codeMsg.ok ? <Check size={16} className="mt-0.5 shrink-0" /> : <X size={16} className="mt-0.5 shrink-0" />}{codeMsg.t}</p>}
        </Card>
      </div>

      <Modal open={!!target} onClose={() => setTarget(null)} size="sm" title="Confirmer le changement de formule"
        footer={<><Button variant="outline" onClick={() => setTarget(null)}>Annuler</Button><Button variant="gold" onClick={confirm}>Confirmer</Button></>}>
        <p className="text-sm text-ink-600">Vous passez de <strong>{PLAN_LABEL[plan]}</strong> à <strong>{target && PLAN_LABEL[target]}</strong>.</p>
        {codeMsg?.ok && <Badge tone="green" className="mt-3">Code promotionnel pris en compte</Badge>}
        
      </Modal>
      <Modal open={!!done} onClose={() => setDone(null)} size="sm" footer={<Button onClick={() => setDone(null)}>Explorer la plateforme</Button>}>
        {done && <SuccessPanel title={`Formule ${PLAN_LABEL[done]} activée`}><p>Vos accès ont été mis à jour.</p></SuccessPanel>}
      </Modal>
    </>
  )
}
