import { useRef, useState } from 'react'
import { Bell, Camera, Globe, ImageIcon, Info, Link2, LogOut, AtSign, RotateCcw, Save, Trash2 } from 'lucide-react'
import { COUNTRIES, SECTORS } from '../../data/mock'
import { useStore } from '../../store'
import { navigate } from '../../router'
import { Avatar, Badge, brandHue, Button, Card, Field, Input, PageHeader, PLAN_LABEL, Select, Textarea, Toggle, useUI, cn } from '../../ui'
import type { PlanId, Profile } from '../../types'

/** Réduit la photo choisie à 256 px afin de rester léger dans localStorage. */
function resize(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader()
    r.onerror = () => rej()
    r.onload = () => {
      const img = new Image()
      img.onload = () => {
        const s = Math.min(1, 256 / Math.max(img.width, img.height))
        const c = document.createElement('canvas'); c.width = img.width * s; c.height = img.height * s
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.85))
      }
      img.onerror = () => rej(); img.src = r.result as string
    }
    r.readAsDataURL(file)
  })
}

export function ProfilePage() {
  const { profile, setProfile, plan } = useStore()
  const { toast } = useUI()
  const [f, setF] = useState<Profile>(profile)
  const file = useRef<HTMLInputElement>(null)
  const set = (k: keyof Profile) => (e: { target: { value: string } }) => setF(x => ({ ...x, [k]: e.target.value }))
  const dirty = JSON.stringify(f) !== JSON.stringify(profile)
  const pick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fl = e.target.files?.[0]; if (!fl) return
    if (!fl.type.startsWith('image/')) return toast('Veuillez choisir une image.', 'info')
    try { setF(x => ({ ...x, photo: null })); const d = await resize(fl); setF(x => ({ ...x, photo: d })) } catch { toast('Image illisible.', 'info') }
  }
  return (
    <>
      <PageHeader eyebrow="Compte" title="Mon Profil" subtitle="Ces informations alimentent votre fiche dans l’annuaire."
        actions={<><Button variant="outline" disabled={!dirty} onClick={() => setF(profile)}>Annuler</Button><Button variant="gold" disabled={!dirty} onClick={() => { setProfile(f); toast('Profil enregistré sur cet appareil.') }}><Save size={15} />Enregistrer</Button></>} />
      <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="mb-5 font-display text-xl font-semibold">Photo de profil</h2>
            <div className="flex flex-wrap items-center gap-5"><Avatar name={f.fullName} src={f.photo} hue={f.hue} size={88} />
              <div className="space-y-3"><div className="flex flex-wrap gap-2"><input ref={file} type="file" accept="image/*" hidden onChange={pick} /><Button variant="outline" size="sm" onClick={() => file.current?.click()}><Camera size={14} />Choisir une photo</Button>{f.photo && <Button variant="ghost" size="sm" onClick={() => setF(x => ({ ...x, photo: null }))}><Trash2 size={14} />Retirer</Button>}</div>
                <div className="flex items-center gap-2 text-xs text-ink-500">Couleur de l’avatar : {[38, 10, 22, 50, 0, 30].map(h => <button key={h} aria-label={`Teinte ${h}`} onClick={() => setF(x => ({ ...x, hue: h }))} className={cn('h-5 w-5 cursor-pointer rounded-full ring-offset-2 transition', f.hue === h && 'ring-2 ring-ink-900')} style={{ background: `hsl(${brandHue(h)} 62% 38%)` }} />)}</div></div></div>
          </Card>
          <Card className="p-6"><h2 className="mb-5 font-display text-xl font-semibold">Informations personnelles</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nom complet"><Input value={f.fullName} onChange={set('fullName')} /></Field>
              <Field label="Titre professionnel"><Input value={f.title} onChange={set('title')} /></Field>
              <Field label="Pays"><Select value={f.country} onChange={set('country')}>{COUNTRIES.map(c => <option key={c}>{c}</option>)}</Select></Field>
              <Field label="Ville"><Input value={f.city} onChange={set('city')} /></Field>
              <Field label="Entreprise"><Input value={f.company} onChange={set('company')} /></Field>
              <Field label="Secteur d’activité"><Select value={f.sector} onChange={set('sector')}>{SECTORS.map(c => <option key={c}>{c}</option>)}</Select></Field>
              <div className="sm:col-span-2"><Field label="Biographie" hint={`${f.bio.length}/400 caractères`}><Textarea maxLength={400} value={f.bio} onChange={set('bio')} /></Field></div>
            </div></Card>
          <Card className="p-6"><h2 className="mb-5 font-display text-xl font-semibold">Présence en ligne</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><Field label="Site web"><div className="relative"><Globe size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" /><Input className="pl-10" value={f.website} onChange={set('website')} /></div></Field></div>
              <Field label="LinkedIn"><div className="relative"><Link2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" /><Input className="pl-10" value={f.linkedin} onChange={set('linkedin')} /></div></Field>
              <Field label="X / Twitter"><div className="relative"><AtSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" /><Input className="pl-10" value={f.twitter} onChange={set('twitter')} /></div></Field>
              <Field label="Instagram"><div className="relative"><ImageIcon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" /><Input className="pl-10" value={f.instagram} onChange={set('instagram')} /></div></Field>
            </div></Card>
        </div>
        <aside className="xl:sticky xl:top-28 xl:self-start"><div className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-400">Aperçu dans l’annuaire</div>
          <Card className="p-5"><div className="flex items-start gap-4"><Avatar name={f.fullName} src={f.photo} hue={f.hue} size={60} /><div className="min-w-0"><div className="truncate font-display text-lg font-semibold">{f.fullName || '—'}</div><div className="text-sm text-ink-600">{f.title}</div><div className="truncate text-sm font-medium text-gold-600">{f.company}</div></div></div>
            <div className="mt-4 flex flex-wrap gap-2"><Badge>{f.city}, {f.country}</Badge><Badge tone="blue">{f.sector}</Badge><Badge tone="gold">Membre {PLAN_LABEL[plan]}</Badge></div><p className="mt-3 line-clamp-5 text-sm text-ink-600">{f.bio}</p></Card>
          {dirty && <p className="mt-3 text-xs text-amber-600">Modifications non enregistrées.</p>}</aside>
      </div>
    </>
  )
}

export function SettingsPage() {
  const { plan, setPlan, logout, resetDemo } = useStore()
  const { toast, confirm } = useUI()
  const [n, setN] = useState({ news: true, community: true, consult: true, digest: false })
  const rows: [keyof typeof n, string, string][] = [['news', 'Annonces GCAP11', 'Nouveautés de la plateforme et du programme'], ['community', 'Activité de la communauté', 'Commentaires et réponses à vos publications'], ['consult', 'Rappels de consultations', 'Notification avant chaque rendez-vous'], ['digest', 'Résumé hebdomadaire', 'Un e-mail récapitulatif chaque lundi']]
  return (
    <>
      <PageHeader eyebrow="Compte" title="Paramètres" subtitle="Notifications, formule et gestion de votre session." />
      <div className="grid max-w-4xl gap-6">
        <Card className="p-6"><h2 className="mb-1 flex items-center gap-2 font-display text-xl font-semibold"><Bell size={18} className="text-gold-500" />Notifications</h2><p className="mb-4 text-sm text-ink-500">Choisissez les alertes que vous souhaitez recevoir.</p>
          <div className="divide-y divide-ink-100">{rows.map(([k, t, d]) => <div key={k} className="flex items-center justify-between gap-4 py-3.5"><div><div className="text-sm font-medium">{t}</div><div className="text-xs text-ink-500">{d}</div></div><Toggle label={t} checked={n[k]} onChange={v => { setN(x => ({ ...x, [k]: v })); toast(`${t} : ${v ? 'activé' : 'désactivé'}`, 'info') }} /></div>)}</div></Card>
        <Card className="p-6"><h2 className="mb-1 font-display text-xl font-semibold">Ma formule</h2><p className="mb-4 text-sm text-ink-500">Choisissez votre niveau d’accès : Standard, Premium ou VIP.</p>
          <div className="grid gap-3 sm:grid-cols-3">{(['standard', 'premium', 'vip'] as PlanId[]).map(p => <button key={p} onClick={() => { setPlan(p); toast(`Formule ${PLAN_LABEL[p]} activée`, 'info') }} className={cn('cursor-pointer rounded-xl border p-4 text-left transition', plan === p ? 'border-gold-400 bg-gold-50 ring-2 ring-gold-200' : 'border-ink-200 hover:border-ink-400')}><div className="font-semibold">{PLAN_LABEL[p]}</div><div className="text-xs text-ink-500">{plan === p ? 'Active' : 'Activer'}</div></button>)}</div></Card>
        <Card className="p-6"><h2 className="mb-4 font-display text-xl font-semibold">Session</h2>
          <div className="flex flex-wrap gap-3"><Button variant="outline" onClick={() => { logout(); navigate('/') }}><LogOut size={15} />Se déconnecter</Button>
            <Button variant="danger" onClick={() => confirm({ title: 'Réinitialiser vos préférences ?', tone: 'danger', confirmLabel: 'Réinitialiser', simulated: false, body: <p>Votre profil, votre formule et vos inscriptions seront remis à leur état initial.</p>, onConfirm: resetDemo })}><RotateCcw size={15} />Réinitialiser</Button></div></Card>
      </div>
    </>
  )
}
