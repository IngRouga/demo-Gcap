import { useState } from 'react'
import { CalendarCheck, CalendarClock, Clock, Crown, Star, Video, X } from 'lucide-react'
import { useStore } from '../../store'
import { Avatar, Badge, Button, Card, EmptyState, Modal, PageHeader, SuccessPanel, canAccess, cn, useUI } from '../../ui'
import type { Booking } from '../../types'

export default function Consultations() {
  const { consultants, plan, bookings, addBooking, removeBooking } = useStore()
  const { toast } = useUI()
  const [sel, setSel] = useState<Record<string, string>>({})
  const [confirmed, setConfirmed] = useState<Booking | null>(null)
  const [cancel, setCancel] = useState<string | null>(null)

  const book = (cid: string) => {
    const c = consultants.find(x => x.id === cid)!
    const s = c.slots.find(x => x.id === sel[cid])!
    const b: Booking = { id: 'b' + Date.now(), consultantId: cid, consultantName: c.name, slot: s.label, duration: c.duration, price: c.price, ref: 'GCAP-' + Math.floor(1000 + Math.random() * 9000) }
    addBooking(b); setConfirmed(b)
  }
  const active = consultants.filter(c => c.active)
  return (
    <>
      <PageHeader eyebrow="Experts" title="Consultations en ligne" subtitle="Réservez un échange individuel avec un consultant du réseau. Tarifs indicatifs." />
      {bookings.length > 0 && (
        <Card className="mb-8 p-5"><h2 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold"><CalendarCheck size={17} className="text-gold-500" />Mes consultations à venir</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{bookings.map(b => (
            <div key={b.id} className="flex items-start justify-between gap-3 rounded-xl bg-ink-50 p-4"><div><div className="font-semibold">{b.consultantName}</div><div className="text-sm text-ink-600">{b.slot} · {b.duration}</div><div className="mt-1 text-xs text-ink-400">Réf. {b.ref}</div></div>
              <button onClick={() => setCancel(b.id)} aria-label="Annuler" className="cursor-pointer rounded-lg p-1.5 text-ink-400 hover:bg-white hover:text-rose-600"><X size={16} /></button></div>))}</div></Card>
      )}
      {active.length === 0 ? <EmptyState title="Aucun consultant disponible" /> : (
        <div className="grid gap-6 lg:grid-cols-2">
          {active.map(c => {
            const chosen = c.slots.find(s => s.id === sel[c.id])
            return (
              <Card key={c.id} className="flex flex-col p-6">
                <div className="flex items-start gap-4"><Avatar name={c.name} hue={c.hue} size={64} />
                  <div className="min-w-0 flex-1"><h3 className="font-display text-xl font-semibold">{c.name}</h3><p className="text-sm text-gold-600">{c.title}</p>
                    <div className="mt-1 flex items-center gap-1 text-xs text-ink-500"><Star size={13} className="fill-gold-400 text-gold-400" /><b className="text-ink-800">{c.rating.toFixed(1)}</b> · {c.sessions} consultations</div></div>
                  <div className="text-right"><div className="font-display text-2xl font-semibold">{c.price}</div><div className="flex items-center justify-end gap-1 text-xs text-ink-500"><Clock size={12} />{c.duration}</div></div></div>
                <p className="mt-4 text-sm text-ink-600">{c.bio}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{c.expertise.map(e => <Badge key={e} tone="blue">{e}</Badge>)}</div>
                <div className="mt-5 flex-1"><div className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-400">Créneaux disponibles</div>
                  <div className="flex flex-wrap gap-2">{c.slots.map(s => {
                    const locked = s.vip && !canAccess(plan, 'vip'); const on = sel[c.id] === s.id
                    return <button key={s.id} disabled={locked} onClick={() => setSel(x => ({ ...x, [c.id]: s.id }))} title={locked ? 'Créneau prioritaire réservé aux membres VIP' : undefined}
                      className={cn('flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition', on ? 'border-ink-900 bg-ink-900 text-white shadow' : 'border-ink-200 bg-white text-ink-700 hover:border-gold-500', locked && '!cursor-not-allowed opacity-45 hover:!border-ink-200')}>{s.vip && <Crown size={12} className={on ? 'text-gold-300' : 'text-violet-500'} />}{s.label}</button>
                  })}</div>
                  {c.slots.some(s => s.vip) && <p className="mt-2 flex items-center gap-1 text-[11px] text-ink-400"><Crown size={11} className="text-violet-500" />Créneaux prioritaires pour les membres VIP</p>}</div>
                <Button variant="gold" className="mt-5 w-full" disabled={!chosen} onClick={() => book(c.id)}><Video size={15} />{chosen ? `Réserver · ${chosen.label}` : 'Choisissez un créneau'}</Button>
              </Card>
            )
          })}
        </div>
      )}

      <Modal open={!!confirmed} onClose={() => setConfirmed(null)} size="sm" footer={<Button onClick={() => setConfirmed(null)}>Terminer</Button>}>
        {confirmed && <SuccessPanel title="Réservation confirmée" icon={<CalendarClock size={30} />}>
          <div className="mx-auto mt-3 max-w-xs rounded-xl bg-ink-50 p-4 text-left text-sm"><div className="font-semibold">{confirmed.consultantName}</div><div>{confirmed.slot}</div><div className="text-ink-500">{confirmed.duration} · {confirmed.price} (indicatif)</div><div className="mt-2 font-mono text-xs text-ink-400">Réf. {confirmed.ref}</div></div>
          </SuccessPanel>}
      </Modal>
      <Modal open={!!cancel} onClose={() => setCancel(null)} size="sm" title="Annuler cette consultation ?" footer={<><Button variant="outline" onClick={() => setCancel(null)}>Conserver</Button><Button variant="danger" onClick={() => { removeBooking(cancel!); toast('Consultation annulée.'); setCancel(null) }}>Annuler la consultation</Button></>}>
        <p className="text-sm text-ink-600">Votre créneau sera libéré et le consultant en sera informé.</p>
      </Modal>
    </>
  )
}
