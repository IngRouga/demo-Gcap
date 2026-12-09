import { useMemo, useState } from 'react'
import { ArrowLeft, Briefcase, Building2, Globe, MapPin, Search, Send, Mail, CalendarDays } from 'lucide-react'
import { COUNTRIES, MEMBERS, SECTORS } from '../../data/mock'
import { Link, navigate } from '../../router'
import { Avatar, Badge, brandHue, Button, Card, EmptyState, Field, Modal, PageHeader, Select, SuccessPanel, Textarea, useUI } from '../../ui'
import { useStore } from '../../store'

export function Directory() {
  const [q, setQ] = useState('')
  const [country, setCountry] = useState('')
  const [sector, setSector] = useState('')
  const [contact, setContact] = useState<string | null>(null)
  const list = useMemo(() => MEMBERS.filter(m => m.name.toLowerCase().includes(q.toLowerCase()) && (!country || m.country === country) && (!sector || m.sector === sector)), [q, country, sector])
  return (
    <>
      <PageHeader eyebrow="Réseau" title="Annuaire GCAP" subtitle={`${MEMBERS.length} membres, dans ${new Set(MEMBERS.map(m => m.country)).size} pays.`} />
      <Card className="mb-6 grid gap-3 p-4 sm:grid-cols-[1fr_12rem_14rem]">
        <div className="relative"><Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher par nom…" className="h-11 w-full rounded-xl border border-ink-200 bg-white pl-10 pr-3 text-sm focus:border-gold-500 focus:outline-none focus:ring-4 focus:ring-gold-200/50" /></div>
        <Select value={country} onChange={e => setCountry(e.target.value)} aria-label="Pays"><option value="">Tous les pays</option>{COUNTRIES.map(c => <option key={c}>{c}</option>)}</Select>
        <Select value={sector} onChange={e => setSector(e.target.value)} aria-label="Secteur"><option value="">Tous les secteurs</option>{SECTORS.map(c => <option key={c}>{c}</option>)}</Select>
      </Card>
      <p className="mb-4 text-sm text-ink-500">{list.length} profil{list.length > 1 ? 's' : ''}</p>
      {list.length === 0 ? <EmptyState title="Aucun membre trouvé" text="Aucun profil ne correspond à votre recherche." action={<Button variant="outline" onClick={() => { setQ(''); setCountry(''); setSector('') }}>Effacer les filtres</Button>} /> : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {list.map(m => (
            <Card key={m.id} hover className="flex flex-col p-5">
              <div className="flex cursor-pointer items-start gap-4" onClick={() => navigate(`/annuaire/${m.id}`)}>
                <Avatar name={m.name} hue={m.hue} size={60} />
                <div className="min-w-0"><h3 className="truncate font-display text-lg font-semibold">{m.name}</h3><p className="text-sm text-ink-600">{m.title}</p><p className="truncate text-sm font-medium text-gold-600">{m.company}</p></div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2"><Badge><MapPin size={11} />{m.city}, {m.country}</Badge><Badge tone="blue">{m.sector}</Badge></div>
              <p className="mt-3 line-clamp-3 flex-1 text-sm text-ink-600">{m.project}</p>
              <div className="mt-4 flex gap-2"><Button variant="outline" size="sm" className="flex-1" onClick={() => navigate(`/annuaire/${m.id}`)}>Voir le profil</Button><Button size="sm" className="flex-1" onClick={() => setContact(m.id)}><Mail size={13} />Contacter</Button></div>
            </Card>
          ))}
        </div>
      )}
      <ContactModal id={contact} onClose={() => setContact(null)} />
    </>
  )
}

export function ContactModal({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { profile } = useStore()
  const m = MEMBERS.find(x => x.id === id)
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)
  const close = () => { onClose(); setTimeout(() => { setSent(false); setMsg('') }, 200) }
  return (
    <Modal open={!!m} onClose={close} size="md" title={sent ? undefined : `Contacter ${m?.name}`}
      footer={sent ? <Button onClick={close}>Fermer</Button> : <><Button variant="outline" onClick={close}>Annuler</Button><Button disabled={msg.trim().length < 5} onClick={() => setSent(true)}><Send size={14} />Envoyer le message</Button></>}>
      {sent ? <SuccessPanel title="Message envoyé"><p>Votre message à {m?.name} a bien été envoyé.</p></SuccessPanel> : (
        <div className="space-y-4"><div className="flex items-center gap-3 rounded-xl bg-ink-50 p-3"><Avatar name={m?.name ?? ''} hue={m?.hue} size={42} /><div className="text-sm"><div className="font-semibold">{m?.name}</div><div className="text-ink-500">{m?.title} · {m?.company}</div></div></div>
          <Field label="Votre message" hint={`De la part de ${profile.fullName}`}><Textarea value={msg} onChange={e => setMsg(e.target.value)} placeholder="Bonjour, je souhaiterais échanger au sujet de…" /></Field></div>
      )}
    </Modal>
  )
}

export function MemberDetail({ id }: { id: string }) {
  const m = MEMBERS.find(x => x.id === id)
  const { toast } = useUI()
  const [contact, setContact] = useState<string | null>(null)
  if (!m) return <EmptyState title="Profil introuvable" action={<Button onClick={() => navigate('/annuaire')}>Retour à l’annuaire</Button>} />
  const similar = MEMBERS.filter(x => x.id !== m.id && (x.sector === m.sector || x.country === m.country)).slice(0, 3)
  return (
    <div className="animate-fade-up">
      <Link to="/annuaire" className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-900"><ArrowLeft size={15} />Annuaire</Link>
      <Card className="overflow-hidden">
        <div className="h-32 sm:h-40" style={{ background: `linear-gradient(120deg, hsl(${brandHue(m.hue)} 70% 11%), hsl(${brandHue(m.hue)} 66% 25%) 60%, hsl(${brandHue(m.hue) + 24} 64% 40%))` }} />
        <div className="px-6 pb-7 sm:px-10">
          <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
            <Avatar name={m.name} hue={m.hue} size={104} className="!ring-4" />
            <div className="flex gap-2"><Button variant="outline" onClick={() => toast(`Ouverture du site de ${m.company}…`, 'info')}><Globe size={15} />Site web</Button><Button onClick={() => setContact(m.id)}><Mail size={15} />Contacter</Button></div>
          </div>
          <h1 className="mt-4 font-display text-3xl font-semibold">{m.name}</h1>
          <p className="text-ink-600">{m.title} · <span className="font-medium text-gold-600">{m.company}</span></p>
          <div className="mt-3 flex flex-wrap gap-2"><Badge><MapPin size={11} />{m.city}, {m.country}</Badge><Badge tone="blue"><Briefcase size={11} />{m.sector}</Badge><Badge tone="gold"><CalendarDays size={11} />Membre depuis {m.since}</Badge></div>
        </div>
      </Card>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-6"><h2 className="mb-2 font-display text-xl font-semibold">À propos</h2><p className="leading-relaxed text-ink-600">{m.bio}</p></Card>
          <Card className="p-6"><h2 className="mb-2 flex items-center gap-2 font-display text-xl font-semibold"><Building2 size={18} className="text-gold-500" />Projet</h2><p className="leading-relaxed text-ink-600">{m.project}</p></Card>
        </div>
        <Card className="h-fit p-6"><h2 className="mb-4 font-display text-xl font-semibold">Coordonnées</h2>
          <dl className="space-y-3 text-sm"><div><dt className="text-xs uppercase tracking-wide text-ink-400">E-mail</dt><dd className="break-all font-medium">{m.email}</dd></div><div><dt className="text-xs uppercase tracking-wide text-ink-400">Site web</dt><dd className="break-all font-medium">{m.website.replace('https://', '')}</dd></div><div><dt className="text-xs uppercase tracking-wide text-ink-400">Localisation</dt><dd className="font-medium">{m.city}, {m.country}</dd></div></dl></Card>
      </div>
      {similar.length > 0 && <div className="mt-8"><h2 className="mb-3 font-display text-xl font-semibold">Profils similaires</h2><div className="grid gap-4 sm:grid-cols-3">{similar.map(s => <Link key={s.id} to={`/annuaire/${s.id}`}><Card hover className="flex items-center gap-3 p-4"><Avatar name={s.name} hue={s.hue} size={44} /><div className="min-w-0"><div className="truncate font-semibold">{s.name}</div><div className="truncate text-xs text-ink-500">{s.company}</div></div></Card></Link>)}</div></div>}
      <ContactModal id={contact} onClose={() => setContact(null)} />
    </div>
  )
}
