import { useState } from 'react'
import { Check, Copy, FileUp, KeyRound, Pencil, Pin, Plus, Search, ShieldBan, Trash2, UserCheck, UserPlus, UserX, X, Upload, CheckCircle2, Flag } from 'lucide-react'
import { MONTHLY_SIGNUPS, PLANS } from '../../data/mock'
import { useStore } from '../../store'
import { navigate } from '../../router'
import { AccessBadge, Avatar, Badge, Button, Card, EmptyState, Field, Input, Modal, PageHeader, PLAN_LABEL, Pills, Select, Textarea, Toggle, useUI, cn } from '../../ui'
import { StatCard, TYPE_META } from '../../components/common'
import { AccessFlow, Bars, StatusBadge, Table } from './parts'
import type { Access, AccessRequest, ActivationCode, Participant, PlanId, Resource, ResourceType } from '../../types'
import { Briefcase, ClipboardList, Gem, GraduationCap, Library, MessagesSquare, Users } from 'lucide-react'

const newCode = () => { const r = () => Math.random().toString(36).slice(2, 6).toUpperCase(); return `GCAP-${r()}-${r()}` }
const today = () => new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })

/* ───────── Overview ───────── */
export function AdminOverview() {
  const { requests, adminMembers, resources, courses, posts, participants, codes } = useStore()
  const pending = requests.filter(r => r.status === 'pending')
  const plans = (['standard', 'premium', 'vip'] as PlanId[]).map(p => ({ p, n: { standard: 214, premium: 58, vip: 14 }[p] + adminMembers.filter(m => m.plan === p).length - { standard: 2, premium: 2, vip: 2 }[p] }))
  const total = plans.reduce((s, x) => s + x.n, 0)
  return (
    <>
      <PageHeader eyebrow="Administration" title="Vue d’ensemble" subtitle="Indicateurs clés de la communauté GCAP11." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={<ClipboardList size={20} />} label="Participants officiels" value={412 + participants.length - 9} hint="Liste GCAP11" />
        <StatCard icon={<Users size={20} />} label="Membres actifs" value={total} hint={`${Math.round((total / 412) * 100)} % d’activation`} tone="green" />
        <StatCard icon={<UserCheck size={20} />} label="Demandes en attente" value={pending.length} hint="À valider" tone="gold" />
        <StatCard icon={<KeyRound size={20} />} label="Codes non utilisés" value={codes.filter(c => c.status === 'Non utilisé').length + 37} hint="Envoyés, en attente" tone="violet" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="p-6 xl:col-span-2"><h2 className="mb-1 font-display text-xl font-semibold">Nouvelles inscriptions</h2><p className="mb-5 text-sm text-ink-500">Par mois, depuis le lancement</p><Bars data={MONTHLY_SIGNUPS} /></Card>
        <Card className="p-6"><h2 className="mb-5 font-display text-xl font-semibold">Répartition des formules</h2>
          <div className="space-y-4">{plans.map(({ p, n }) => <div key={p}><div className="mb-1.5 flex justify-between text-sm"><span className="font-medium">{PLAN_LABEL[p]}</span><span className="text-ink-500">{n} · {Math.round((n / total) * 100)} %</span></div><div className="h-2 overflow-hidden rounded-full bg-ink-100"><div className={cn('h-full rounded-full', p === 'vip' ? 'bg-violet-500' : p === 'premium' ? 'bg-gold-400' : 'bg-ink-700')} style={{ width: `${(n / total) * 100}%` }} /></div></div>)}</div></Card>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Library size={20} />} label="Ressources publiées" value={resources.filter(r => r.published).length} hint={`${resources.filter(r => !r.published).length} en brouillon`} />
        <StatCard icon={<GraduationCap size={20} />} label="Formations en ligne" value={courses.filter(c => c.published).length} tone="gold" />
        <StatCard icon={<MessagesSquare size={20} />} label="Publications" value={posts.length + 118} hint={`${posts.filter(p => p.reported).length} signalée(s)`} tone="green" />
        <StatCard icon={<Briefcase size={20} />} label="Consultations ce mois" value={37} tone="violet" />
      </div>
      <div className="mt-6"><AccessFlow /></div>
      <Card className="p-6"><div className="mb-4 flex items-center justify-between"><h2 className="font-display text-xl font-semibold">Demandes à traiter</h2><Button size="sm" variant="outline" onClick={() => navigate('/admin/demandes')}>Tout voir</Button></div>
        {pending.length === 0 ? <p className="text-sm text-ink-500">Aucune demande en attente. 🎉</p> : pending.map(r => <div key={r.id} className="flex items-center justify-between gap-3 border-b border-ink-100 py-3 last:border-0"><div><div className="font-medium">{r.name}</div><div className="text-xs text-ink-500">{r.country} · {r.date}</div></div><Button size="sm" onClick={() => navigate('/admin/demandes')}>Examiner</Button></div>)}</Card>
    </>
  )
}

/* ───────── Participants ───────── */
export function AdminParticipants() {
  const { participants, setParticipants, codes, setCodes } = useStore()
  const { toast, confirm } = useUI()
  const [q, setQ] = useState('')
  const [add, setAdd] = useState(false)
  const [imp, setImp] = useState<'closed' | 'open' | 'preview'>('closed')
  const [gen, setGen] = useState(false)
  const [target, setTarget] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const list = participants.filter(p => (p.name + p.email).toLowerCase().includes(q.toLowerCase()))
  const patch = (id: string, v: Partial<Participant>) => setParticipants(x => x.map(p => p.id === id ? { ...p, ...v } : p))
  const issue = (p: Participant) => { const code: ActivationCode = { code: newCode(), participant: p.name, status: 'Non utilisé', date: `Envoyé le ${today()}` }; setCodes(c => [code, ...c]); patch(p.id, { activation: 'Code envoyé' }); toast(`Code ${code.code} généré pour ${p.name}.`) }

  return (
    <>
      <PageHeader eyebrow="Accès" title="Participants" subtitle="Liste officielle des participants GCAP11 et état d’activation de leur compte."
        actions={<><Button variant="outline" onClick={() => setImp('open')}><FileUp size={15} />Importer</Button><Button variant="outline" onClick={() => setGen(true)}><KeyRound size={15} />Générer un code</Button><Button variant="gold" onClick={() => setAdd(true)}><UserPlus size={15} />Ajouter un participant</Button></>} />
      <AccessFlow />
      <Card>
        <div className="flex flex-col gap-3 border-b border-ink-100 p-4 sm:flex-row sm:items-center sm:justify-between"><div className="relative sm:w-80"><Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" /><Input value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher un participant…" className="!h-10 pl-10" /></div><span className="text-sm text-ink-500">{list.length} participant(s)</span></div>
        <Table head={['Nom', 'E-mail', 'Téléphone', 'Statut participant', 'Activation', 'Actions']} empty={!list.length}>
          {list.map(p => (
            <tr key={p.id}>
              <td className="font-medium">{p.name}</td><td className="text-ink-600">{p.email}</td><td className="whitespace-nowrap text-ink-600">{p.phone}</td>
              <td><StatusBadge s={p.status} /></td><td><StatusBadge s={p.activation} /></td>
              <td><div className="flex flex-wrap gap-1.5">
                {p.status !== 'Officiel' && <Button size="sm" variant="soft" onClick={() => confirm({ title: 'Approuver la demande', body: <p>Passer <b>{p.name}</b> en participant officiel ?</p>, onConfirm: () => { patch(p.id, { status: 'Officiel' }); toast(`${p.name} est désormais participant officiel.`) } })}><UserCheck size={13} />Approuver</Button>}
                {p.activation !== 'Activé' && p.activation !== 'Suspendu' && <Button size="sm" variant="soft" onClick={() => issue(p)}><KeyRound size={13} />Code</Button>}
                {p.activation === 'Suspendu' ? <Button size="sm" variant="soft" onClick={() => { patch(p.id, { activation: 'Non activé' }); toast(`${p.name} réactivé.`) }}>Réactiver</Button>
                  : <Button size="sm" variant="ghost" className="!text-rose-600 hover:!bg-rose-50" onClick={() => confirm({ title: 'Suspendre ce membre', tone: 'danger', confirmLabel: 'Suspendre', body: <p>Suspendre l’accès de <b>{p.name}</b> ?</p>, onConfirm: () => { patch(p.id, { activation: 'Suspendu' }); toast(`${p.name} suspendu.`) } })}><ShieldBan size={13} />Suspendre</Button>}
              </div></td>
            </tr>
          ))}
        </Table>
      </Card>

      <Modal open={add} onClose={() => setAdd(false)} title="Ajouter un participant" footer={<><Button variant="outline" onClick={() => setAdd(false)}>Annuler</Button><Button variant="gold" disabled={!form.name || !form.email} onClick={() => { setParticipants(x => [{ id: 'pa' + Date.now(), name: form.name, email: form.email, phone: form.phone || '—', status: 'Officiel', activation: 'Non activé' }, ...x]); setAdd(false); setForm({ name: '', email: '', phone: '' }); toast('Participant ajouté à la liste officielle.') }}>Ajouter</Button></>}>
        <div className="space-y-4"><Field label="Nom complet"><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></Field><Field label="E-mail"><Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></Field><Field label="Téléphone"><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+225 …" /></Field></div>
      </Modal>
      <Modal open={imp !== 'closed'} onClose={() => setImp('closed')} title="Importer des participants"
        footer={imp === 'open' ? <Button variant="outline" onClick={() => setImp('closed')}>Fermer</Button> : <><Button variant="outline" onClick={() => setImp('open')}>Retour</Button><Button variant="gold" onClick={() => { setParticipants(x => [...IMPORT.map((r, i) => ({ id: 'imp' + Date.now() + i, ...r, status: 'Officiel' as const, activation: 'Non activé' as const })), ...x]); setImp('closed'); toast('3 participants importés.') }}>Importer 3 lignes</Button></>}>
        {imp === 'open' ? (
          <button onClick={() => setImp('preview')} className="flex w-full cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-ink-200 px-6 py-10 text-center transition hover:border-gold-500 hover:bg-gold-50/40"><Upload className="text-ink-400" /><span className="font-medium">Glissez un fichier CSV ou cliquez ici</span><span className="text-xs text-ink-400">Formats acceptés : CSV, XLSX</span></button>
        ) : <div><p className="mb-3 flex items-center gap-2 text-sm text-emerald-700"><CheckCircle2 size={16} />participants-exemple.csv — 3 lignes valides détectées</p><Table head={['Nom', 'E-mail', 'Téléphone']}>{IMPORT.map(r => <tr key={r.email}><td>{r.name}</td><td>{r.email}</td><td>{r.phone}</td></tr>)}</Table></div>}
      </Modal>
      <Modal open={gen} onClose={() => setGen(false)} size="sm" title="Générer un code d’activation" footer={<><Button variant="outline" onClick={() => setGen(false)}>Annuler</Button><Button variant="gold" disabled={!target} onClick={() => { const p = participants.find(x => x.id === target)!; issue(p); setGen(false); setTarget('') }}>Générer</Button></>}>
        <Field label="Participant"><Select value={target} onChange={e => setTarget(e.target.value)}><option value="">Choisir…</option>{participants.filter(p => p.activation !== 'Activé' && p.activation !== 'Suspendu').map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</Select></Field>
        <p className="mt-3 text-xs text-ink-400">{codes.length} codes déjà émis.</p>
      </Modal>
    </>
  )
}
const IMPORT = [{ name: 'Awa Sanogo', email: 'a.sanogo@exemple.example', phone: '+225 05 00 00 12 12' }, { name: 'Elie Zinsou', email: 'e.zinsou@exemple.example', phone: '+229 96 00 21 21' }, { name: 'Linda Mukendi', email: 'l.mukendi@exemple.example', phone: '+243 99 000 31 31' }]

/* ───────── Members ───────── */
export function AdminMembers() {
  const { adminMembers, setAdminMembers } = useStore()
  const { toast, confirm } = useUI()
  const [q, setQ] = useState('')
  const list = adminMembers.filter(m => (m.name + m.email).toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <PageHeader eyebrow="Communauté" title="Membres" subtitle="Comptes activés, formule et statut." />
      <Card>
        <div className="border-b border-ink-100 p-4"><div className="relative sm:w-80"><Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" /><Input value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher un membre…" className="!h-10 pl-10" /></div></div>
        <Table head={['Membre', 'Formule', 'Inscrit le', 'Dernière visite', 'Statut', 'Actions']} empty={!list.length}>
          {list.map(m => <tr key={m.id}>
            <td><div className="flex items-center gap-3"><Avatar name={m.name} size={36} hue={(m.name.length * 37) % 360} /><div><div className="font-medium">{m.name}</div><div className="text-xs text-ink-500">{m.email}</div></div></div></td>
            <td><Select value={m.plan} onChange={e => { setAdminMembers(x => x.map(y => y.id === m.id ? { ...y, plan: e.target.value as PlanId } : y)); toast(`Formule de ${m.name} : ${PLAN_LABEL[e.target.value as PlanId]}.`) }} className="!h-9 !w-32 !text-xs">{(['standard', 'premium', 'vip'] as PlanId[]).map(p => <option key={p} value={p}>{PLAN_LABEL[p]}</option>)}</Select></td>
            <td className="whitespace-nowrap text-ink-600">{m.joined}</td><td className="whitespace-nowrap text-ink-600">{m.lastSeen}</td><td><StatusBadge s={m.status} /></td>
            <td><Button size="sm" variant={m.status === 'Actif' ? 'ghost' : 'soft'} className={m.status === 'Actif' ? '!text-rose-600 hover:!bg-rose-50' : ''} onClick={() => confirm({ title: m.status === 'Actif' ? 'Suspendre ce membre' : 'Réactiver ce membre', tone: m.status === 'Actif' ? 'danger' : 'primary', body: <p><b>{m.name}</b></p>, onConfirm: () => { setAdminMembers(x => x.map(y => y.id === m.id ? { ...y, status: m.status === 'Actif' ? 'Suspendu' : 'Actif' } : y)); toast('Statut mis à jour.') } })}>{m.status === 'Actif' ? <><UserX size={13} />Suspendre</> : 'Réactiver'}</Button></td>
          </tr>)}
        </Table>
      </Card>
    </>
  )
}

/* ───────── Codes d'activation ───────── */
export function AdminCodes() {
  const { codes, setCodes, participants } = useStore()
  const { toast, confirm } = useUI()
  const [f, setF] = useState<'all' | ActivationCode['status']>('all')
  const [gen, setGen] = useState(false)
  const [target, setTarget] = useState('')
  const list = codes.filter(c => f === 'all' || c.status === f)
  const n = (s: ActivationCode['status']) => codes.filter(c => c.status === s).length
  return (
    <>
      <PageHeader eyebrow="Accès" title="Codes d’activation" subtitle="Chaque code est à usage unique et rattaché à un participant de la liste officielle." actions={<Button variant="gold" onClick={() => setGen(true)}><Plus size={15} />Générer un code</Button>} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3"><StatCard icon={<KeyRound size={20} />} label="Non utilisés" value={n('Non utilisé')} tone="gold" /><StatCard icon={<Check size={20} />} label="Utilisés" value={n('Utilisé')} tone="green" /><StatCard icon={<X size={20} />} label="Expirés" value={n('Expiré')} /></div>
      <Card>
        <div className="border-b border-ink-100 p-4"><Pills value={f} onChange={setF} options={[{ value: 'all', label: 'Tous' }, { value: 'Non utilisé', label: 'Non utilisés' }, { value: 'Utilisé', label: 'Utilisés' }, { value: 'Expiré', label: 'Expirés' }]} /></div>
        <Table head={['Code', 'Participant', 'Statut', 'Date', 'Actions']} empty={!list.length}>
          {list.map(c => <tr key={c.code}><td className="font-mono font-medium">{c.code}</td><td>{c.participant}</td><td><StatusBadge s={c.status} /></td><td className="whitespace-nowrap text-ink-600">{c.date}</td>
            <td><div className="flex gap-1.5"><Button size="sm" variant="soft" onClick={() => { navigator.clipboard?.writeText(c.code).catch(() => {}); toast('Code copié.') }}><Copy size={13} />Copier</Button>
              {c.status === 'Non utilisé' && <Button size="sm" variant="ghost" className="!text-rose-600 hover:!bg-rose-50" onClick={() => confirm({ title: 'Révoquer ce code', tone: 'danger', confirmLabel: 'Révoquer', body: <p>Le code <b className="font-mono">{c.code}</b> ne sera plus utilisable.</p>, onConfirm: () => { setCodes(x => x.map(y => y.code === c.code ? { ...y, status: 'Expiré', date: `Révoqué le ${today()}` } : y)); toast('Code révoqué.') } })}>Révoquer</Button>}</div></td></tr>)}
        </Table>
      </Card>
      <Modal open={gen} onClose={() => setGen(false)} size="sm" title="Générer un code d’activation" footer={<><Button variant="outline" onClick={() => setGen(false)}>Annuler</Button><Button variant="gold" disabled={!target} onClick={() => { const c = newCode(); setCodes(x => [{ code: c, participant: target, status: 'Non utilisé', date: `Envoyé le ${today()}` }, ...x]); setGen(false); setTarget(''); toast(`Code ${c} généré.`) }}>Générer</Button></>}>
        <Field label="Participant"><Select value={target} onChange={e => setTarget(e.target.value)}><option value="">Choisir…</option>{participants.filter(p => p.activation !== 'Activé').map(p => <option key={p.id}>{p.name}</option>)}</Select></Field>
      </Modal>
    </>
  )
}

/* ───────── Demandes d'accès ───────── */
export function AdminRequests() {
  const { requests, setRequests, setCodes, setParticipants, participants } = useStore()
  const { toast, confirm } = useUI()
  const [f, setF] = useState<'all' | AccessRequest['status']>('pending')
  const list = requests.filter(r => f === 'all' || r.status === f)
  const tone = { pending: 'amber', approved: 'green', rejected: 'red' } as const
  const label = { pending: 'En attente', approved: 'Approuvée', rejected: 'Rejetée' }
  const decide = (r: AccessRequest, s: 'approved' | 'rejected') => confirm({
    title: s === 'approved' ? 'Approuver la demande' : 'Rejeter la demande', tone: s === 'approved' ? 'gold' : 'danger', confirmLabel: s === 'approved' ? 'Approuver' : 'Rejeter',
    body: <p>{s === 'approved' ? <>Approuver l’accès de <b>{r.name}</b> et lui envoyer un code d’activation ?</> : <>Rejeter la demande de <b>{r.name}</b> ?</>}</p>,
    onConfirm: () => {
      setRequests(x => x.map(y => y.id === r.id ? { ...y, status: s } : y))
      if (s === 'approved') {
        setCodes(c => [{ code: newCode(), participant: r.name, status: 'Non utilisé', date: `Envoyé le ${today()}` }, ...c])
        if (!participants.some(p => p.email === r.email)) setParticipants(p => [{ id: 'pa' + Date.now(), name: r.name, email: r.email, phone: '—', status: 'Invité', activation: 'Code envoyé' }, ...p])
      }
      toast(s === 'approved' ? 'Demande approuvée, code généré.' : 'Demande rejetée.')
    },
  })
  return (
    <>
      <PageHeader eyebrow="Accès" title="Demandes d’accès" subtitle="Validation manuelle des personnes hors liste officielle ou sans code d’activation." />
      <div className="mb-5"><Pills value={f} onChange={setF} options={[{ value: 'pending', label: 'En attente', count: requests.filter(r => r.status === 'pending').length }, { value: 'approved', label: 'Approuvées' }, { value: 'rejected', label: 'Rejetées' }, { value: 'all', label: 'Toutes' }]} /></div>
      {list.length === 0 ? <EmptyState title="Aucune demande" text="Toutes les demandes de cette catégorie ont été traitées." /> : (
        <div className="grid gap-4 lg:grid-cols-2">{list.map(r => (
          <Card key={r.id} className="p-5"><div className="flex items-start justify-between gap-3"><div className="flex items-center gap-3"><Avatar name={r.name} size={44} hue={(r.name.length * 41) % 360} /><div><div className="font-semibold">{r.name}</div><div className="text-xs text-ink-500">{r.email} · {r.country}</div></div></div><Badge tone={tone[r.status]}>{label[r.status]}</Badge></div>
            <p className="mt-3 rounded-xl bg-ink-50 p-3 text-sm text-ink-600">« {r.message} »</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><div className="flex gap-2 text-xs text-ink-500"><span>{r.date}</span><Badge tone={r.inList ? 'green' : 'neutral'}>{r.inList ? 'Dans la liste officielle' : 'Hors liste'}</Badge></div>
              {r.status === 'pending' && <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => decide(r, 'rejected')}>Rejeter</Button><Button size="sm" variant="gold" onClick={() => decide(r, 'approved')}><UserCheck size={13} />Approuver</Button></div>}</div></Card>))}</div>
      )}
    </>
  )
}

/* ───────── Ressources (CRUD) ───────── */
export function AdminResources() {
  const { resources, setResources } = useStore()
  const { toast } = useUI()
  const [edit, setEdit] = useState<Resource | null>(null)
  const blank: Resource = { id: '', title: '', type: 'pdf', description: '', access: 'free', author: 'Équipe GCAP', date: new Date().toISOString().slice(0, 10), meta: 'Nouveau', tags: [], views: 0, published: false, hue: 215 }
  const save = () => {
    if (!edit) return
    setResources(x => edit.id ? x.map(r => r.id === edit.id ? edit : r) : [{ ...edit, id: 'r' + Date.now(), hue: (x.length * 47) % 360 }, ...x])
    toast(edit.id ? 'Ressource mise à jour.' : 'Ressource ajoutée (brouillon).'); setEdit(null)
  }
  const upd = (id: string, v: Partial<Resource>) => setResources(x => x.map(r => r.id === id ? { ...r, ...v } : r))
  return (
    <>
      <PageHeader eyebrow="Contenus" title="Ressources" subtitle="Les modifications sont visibles immédiatement dans la bibliothèque des membres." actions={<Button variant="gold" onClick={() => setEdit(blank)}><Plus size={15} />Ajouter une ressource</Button>} />
      <Card><Table head={['Ressource', 'Type', 'Accès', 'Vues', 'Publiée', 'Actions']} empty={!resources.length}>
        {resources.map(r => <tr key={r.id}><td className="max-w-xs"><div className="truncate font-medium">{r.title}</div><div className="text-xs text-ink-500">{r.author}</div></td><td className="whitespace-nowrap text-ink-600">{TYPE_META[r.type].label}</td>
          <td><Select value={r.access} onChange={e => { upd(r.id, { access: e.target.value as Access }); toast('Niveau d’accès modifié.') }} className="!h-9 !w-28 !text-xs"><option value="free">Gratuit</option><option value="premium">Premium</option><option value="vip">VIP</option></Select></td>
          <td className="text-ink-600">{r.views}</td><td><Toggle checked={r.published} label={`Publier ${r.title}`} onChange={v => { upd(r.id, { published: v }); toast(v ? 'Ressource publiée.' : 'Ressource dépubliée.') }} /></td>
          <td><Button size="sm" variant="soft" onClick={() => setEdit(r)}><Pencil size={13} />Modifier</Button></td></tr>)}
      </Table></Card>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? 'Modifier la ressource' : 'Ajouter une ressource'} footer={<><Button variant="outline" onClick={() => setEdit(null)}>Annuler</Button><Button variant="gold" disabled={!edit?.title.trim()} onClick={save}>Enregistrer</Button></>}>
        {edit && <div className="space-y-4"><Field label="Titre"><Input value={edit.title} onChange={e => setEdit({ ...edit, title: e.target.value })} /></Field>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Type"><Select value={edit.type} onChange={e => setEdit({ ...edit, type: e.target.value as ResourceType })}>{Object.entries(TYPE_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Select></Field><Field label="Niveau d’accès"><Select value={edit.access} onChange={e => setEdit({ ...edit, access: e.target.value as Access })}><option value="free">Gratuit</option><option value="premium">Premium</option><option value="vip">VIP</option></Select></Field></div>
          <Field label="Auteur"><Input value={edit.author} onChange={e => setEdit({ ...edit, author: e.target.value })} /></Field>
          <Field label="Description"><Textarea value={edit.description} onChange={e => setEdit({ ...edit, description: e.target.value })} /></Field>
          <div className="flex items-center justify-between rounded-xl bg-ink-50 px-4 py-3 text-sm"><span>Publier immédiatement</span><Toggle checked={edit.published} onChange={v => setEdit({ ...edit, published: v })} label="Publier" /></div></div>}
      </Modal>
    </>
  )
}

/* ───────── Formations ───────── */
export function AdminCourses() {
  const { courses, setCourses } = useStore()
  const { toast } = useUI()
  const upd = (id: string, v: object) => setCourses(x => x.map(c => c.id === id ? { ...c, ...v } : c))
  return (
    <>
      <PageHeader eyebrow="Contenus" title="Formations" subtitle="Gérez la visibilité et le niveau d’accès du catalogue." />
      <Card><Table head={['Formation', 'Modules', 'Inscrits', 'Accès', 'Publiée']}>
        {courses.map(c => <tr key={c.id}><td className="max-w-sm"><div className="truncate font-medium">{c.title}</div><div className="text-xs text-ink-500">{c.category} · {c.duration}</div></td><td>{c.program.length}</td><td>{c.students}</td>
          <td><Select value={c.access} onChange={e => { upd(c.id, { access: e.target.value, price: e.target.value === 'free' ? undefined : c.price ?? '—' }); toast('Niveau d’accès modifié.') }} className="!h-9 !w-28 !text-xs"><option value="free">Gratuit</option><option value="premium">Premium</option><option value="vip">VIP</option></Select></td>
          <td><Toggle checked={c.published} label={`Publier ${c.title}`} onChange={v => { upd(c.id, { published: v }); toast(v ? 'Formation publiée.' : 'Formation dépubliée.') }} /></td></tr>)}
      </Table></Card>
    </>
  )
}

/* ───────── Abonnements ───────── */
export function AdminSubscriptions() {
  const { adminMembers } = useStore()
  const { toast } = useUI()
  const [promos, setPromos] = useState([{ c: 'GCAP11', d: '1 mois offert', on: true, used: 42 }, { c: 'BIENVENUE', d: '−20 % première période', on: true, used: 17 }, { c: 'ALUMNI25', d: '−25 % anciens participants', on: false, used: 3 }])
  return (
    <>
      <PageHeader eyebrow="Revenus" title="Abonnements" subtitle="Aperçu des formules et codes promotionnels." />
      <div className="grid gap-5 md:grid-cols-3">{PLANS.map(p => { const n = { standard: 214, premium: 58, vip: 14 }[p.id]; return <Card key={p.id} className="p-6"><Gem className="mb-3 text-gold-500" size={20} /><div className="font-display text-xl font-semibold">{p.name}</div><div className="mt-3 font-display text-3xl font-semibold">{n}</div><div className="text-sm text-ink-500">membres · tarif à définir</div></Card> })}</div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card><div className="border-b border-ink-100 p-5"><h2 className="font-display text-xl font-semibold">Dernières souscriptions</h2></div><Table head={['Membre', 'Formule', 'Depuis']}>{adminMembers.map(m => <tr key={m.id}><td className="font-medium">{m.name}</td><td><Badge tone={m.plan === 'vip' ? 'violet' : m.plan === 'premium' ? 'gold' : 'neutral'}>{PLAN_LABEL[m.plan]}</Badge></td><td className="text-ink-600">{m.joined}</td></tr>)}</Table></Card>
        <Card><div className="border-b border-ink-100 p-5"><h2 className="font-display text-xl font-semibold">Codes promotionnels</h2></div><Table head={['Code', 'Offre', 'Utilisations', 'Actif']}>{promos.map(p => <tr key={p.c}><td className="font-mono font-medium">{p.c}</td><td className="text-ink-600">{p.d}</td><td>{p.used}</td><td><Toggle checked={p.on} label={p.c} onChange={v => { setPromos(x => x.map(y => y.c === p.c ? { ...y, on: v } : y)); toast(`${p.c} ${v ? 'activé' : 'désactivé'}.`) }} /></td></tr>)}</Table></Card>
      </div>
    </>
  )
}

/* ───────── Consultants ───────── */
export function AdminConsultants() {
  const { consultants, setConsultants } = useStore()
  const { toast } = useUI()
  const [add, setAdd] = useState(false)
  const [f, setF] = useState({ name: '', title: '', price: '', expertise: '' })
  return (
    <>
      <PageHeader eyebrow="Experts" title="Consultants" subtitle="Gérez les experts proposés dans la marketplace de consultations." actions={<Button variant="gold" onClick={() => setAdd(true)}><Plus size={15} />Ajouter un consultant</Button>} />
      <Card><Table head={['Consultant', 'Expertises', 'Durée', 'Tarif indicatif', 'Séances', 'Visible']}>
        {consultants.map(c => <tr key={c.id}><td><div className="flex items-center gap-3"><Avatar name={c.name} hue={c.hue} size={38} /><div><div className="font-medium">{c.name}</div><div className="text-xs text-ink-500">{c.title}</div></div></div></td><td><div className="flex flex-wrap gap-1">{c.expertise.slice(0, 2).map(e => <Badge key={e} tone="blue">{e}</Badge>)}</div></td><td>{c.duration}</td><td className="font-medium">{c.price}</td><td>{c.sessions}</td>
          <td><Toggle checked={c.active} label={`Afficher ${c.name}`} onChange={v => { setConsultants(x => x.map(y => y.id === c.id ? { ...y, active: v } : y)); toast(v ? 'Consultant visible.' : 'Consultant masqué.') }} /></td></tr>)}
      </Table></Card>
      <Modal open={add} onClose={() => setAdd(false)} title="Ajouter un consultant" footer={<><Button variant="outline" onClick={() => setAdd(false)}>Annuler</Button><Button variant="gold" disabled={!f.name || !f.title} onClick={() => { setConsultants(x => [...x, { id: 'k' + Date.now(), name: f.name, title: f.title, expertise: f.expertise.split(',').map(s => s.trim()).filter(Boolean), bio: 'Nouveau consultant ajouté depuis l’administration.', duration: '45 min', price: f.price || 'À définir', rating: 5, sessions: 0, hue: (x.length * 53) % 360, active: true, slots: [{ id: 's1', label: 'Lun. 14 déc. · 10:00' }, { id: 's2', label: 'Mer. 16 déc. · 14:00' }] }]); setAdd(false); setF({ name: '', title: '', price: '', expertise: '' }); toast('Consultant ajouté (visible côté membre).') }}>Ajouter</Button></>}>
        <div className="space-y-4"><Field label="Nom"><Input value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></Field><Field label="Titre / spécialité"><Input value={f.title} onChange={e => setF({ ...f, title: e.target.value })} /></Field><Field label="Expertises" hint="Séparées par des virgules"><Input value={f.expertise} onChange={e => setF({ ...f, expertise: e.target.value })} /></Field><Field label="Tarif indicatif"><Input value={f.price} onChange={e => setF({ ...f, price: e.target.value })} placeholder="60 €" /></Field></div>
      </Modal>
    </>
  )
}

/* ───────── Modération ───────── */
export function AdminModeration() {
  const { posts, setPosts } = useStore()
  const { toast, confirm } = useUI()
  const reported = posts.filter(p => p.reported)
  const remove = (id: string, name: string) => confirm({ title: 'Supprimer cette publication', tone: 'danger', confirmLabel: 'Supprimer', body: <p>La publication de <b>{name}</b> sera retirée du fil de la communauté.</p>, onConfirm: () => { setPosts(x => x.filter(p => p.id !== id)); toast('Publication supprimée.') } })
  return (
    <>
      <PageHeader eyebrow="Communauté" title="Modération" subtitle="Signalements et gestion du fil. Les actions sont répercutées sur la communauté membre." />
      <Card className="mb-6"><div className="flex items-center gap-2 border-b border-ink-100 p-5"><Flag size={18} className="text-amber-500" /><h2 className="font-display text-xl font-semibold">Signalements à traiter</h2><Badge tone="amber">{reported.length}</Badge></div>
        {reported.length === 0 ? <p className="p-6 text-sm text-ink-500">Aucun signalement.</p> : reported.map(p => <div key={p.id} className="flex flex-col gap-3 border-b border-ink-100 p-5 last:border-0 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><div className="font-medium">{p.authorName}</div><p className="line-clamp-2 text-sm text-ink-600">{p.content}</p></div><div className="flex shrink-0 gap-2"><Button size="sm" variant="outline" onClick={() => { setPosts(x => x.map(y => y.id === p.id ? { ...y, reported: false } : y)); toast('Signalement classé.') }}>Conserver</Button><Button size="sm" variant="danger" onClick={() => remove(p.id, p.authorName)}><Trash2 size={13} />Supprimer</Button></div></div>)}</Card>
      <Card><div className="border-b border-ink-100 p-5"><h2 className="font-display text-xl font-semibold">Toutes les publications</h2></div>
        <Table head={['Auteur', 'Contenu', 'Likes', 'Actions']} empty={!posts.length}>
          {posts.map(p => <tr key={p.id}><td className="whitespace-nowrap font-medium">{p.authorName}</td><td className="max-w-md"><p className="line-clamp-2 text-ink-600">{p.content}</p></td><td>{p.likes}</td>
            <td><div className="flex gap-1.5"><Button size="sm" variant="soft" onClick={() => { setPosts(x => x.map(y => y.id === p.id ? { ...y, pinned: !y.pinned } : y)); toast(p.pinned ? 'Épinglage retiré.' : 'Publication épinglée.') }}><Pin size={13} />{p.pinned ? 'Désépingler' : 'Épingler'}</Button><Button size="sm" variant="ghost" className="!text-rose-600 hover:!bg-rose-50" onClick={() => remove(p.id, p.authorName)}><Trash2 size={13} /></Button></div></td></tr>)}
        </Table></Card>
    </>
  )
}
