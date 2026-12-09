import { useState } from 'react'
import { ArrowLeft, Bookmark, BookmarkCheck, Download, Eye, Lock, Pause, Play, Search, Calendar, User } from 'lucide-react'
import { useStore } from '../../store'
import { Link, navigate } from '../../router'
import { AccessBadge, Badge, Button, Card, Cover, EmptyState, PageHeader, Pills, canAccess, cn, useUI } from '../../ui'
import { LockedNotice, TYPE_META, fmtDate } from '../../components/common'
import type { Access, ResourceType } from '../../types'

export function Resources() {
  const { resources, plan } = useStore()
  const [f, setF] = useState<'all' | Access>('all')
  const [t, setT] = useState<'all' | ResourceType>('all')
  const [q, setQ] = useState('')
  const pub = resources.filter(r => r.published)
  const list = pub.filter(r => (f === 'all' || r.access === f) && (t === 'all' || r.type === t) && (r.title + r.tags.join(' ')).toLowerCase().includes(q.toLowerCase()))
  const n = (a: Access) => pub.filter(r => r.access === a).length
  return (
    <>
      <PageHeader eyebrow="Bibliothèque privée" title="Ressources" subtitle="Vidéos, documents, replays de conférences, guides et contenus pédagogiques réservés aux membres." />
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <Pills value={f} onChange={setF} options={[{ value: 'all', label: 'Toutes', count: pub.length }, { value: 'free', label: 'Gratuites', count: n('free') }, { value: 'premium', label: 'Premium', count: n('premium') }, { value: 'vip', label: 'VIP', count: n('vip') }]} />
        <div className="relative w-full lg:w-72"><Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher une ressource…" className="h-10 w-full rounded-xl border border-ink-200 bg-white pl-10 pr-3 text-sm focus:border-gold-500 focus:outline-none focus:ring-4 focus:ring-gold-200/50" /></div>
      </div>
      <div className="mb-6 flex flex-wrap gap-2 text-sm">
        {([['all', 'Tous les formats'], ...Object.entries(TYPE_META).map(([k, v]) => [k, v.label])] as [string, string][]).map(([k, l]) => (
          <button key={k} onClick={() => setT(k as 'all')} className={cn('cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition', t === k ? 'bg-gold-100 text-gold-700' : 'text-ink-500 hover:bg-ink-100')}>{l}</button>
        ))}
      </div>
      {list.length === 0 ? <EmptyState title="Aucune ressource ne correspond" text="Modifiez vos filtres pour élargir la recherche." action={<Button variant="outline" onClick={() => { setF('all'); setT('all'); setQ('') }}>Réinitialiser</Button>} /> : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {list.map(r => {
            const ok = canAccess(plan, r.access)
            return (
              <Card key={r.id} hover onClick={() => navigate(`/ressources/${r.id}`)} className="group flex flex-col overflow-hidden">
                <Cover hue={r.hue} icon={TYPE_META[r.type].icon} className="h-32">
                  <div className="absolute left-4 top-4"><AccessBadge access={r.access} className="!bg-white/95" /></div>
                  {!ok && <div className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-ink-950/60 text-gold-300"><Lock size={13} /></div>}
                </Cover>
                <div className="flex flex-1 flex-col p-5">
                  <div className="text-xs font-medium uppercase tracking-wide text-gold-600">{TYPE_META[r.type].label}</div>
                  <h3 className="mt-1 font-display text-lg font-semibold leading-snug group-hover:text-gold-600">{r.title}</h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-ink-500">{r.description}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-ink-400"><span>{r.meta}</span><span>{fmtDate(r.date)}</span></div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </>
  )
}

export function ResourceDetail({ id }: { id: string }) {
  const { resources, plan } = useStore()
  const { toast } = useUI()
  const [saved, setSaved] = useState(false)
  const [playing, setPlaying] = useState(false)
  const r = resources.find(x => x.id === id)
  if (!r || !r.published) return <EmptyState title="Ressource introuvable" action={<Button onClick={() => navigate('/ressources')}>Retour à la bibliothèque</Button>} />
  const ok = canAccess(plan, r.access)
  const media = r.type === 'video' || r.type === 'replay'
  const related = resources.filter(x => x.published && x.id !== r.id && x.tags.some(t => r.tags.includes(t))).slice(0, 3)

  return (
    <div className="animate-fade-up">
      <Link to="/ressources" className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-900"><ArrowLeft size={15} />Bibliothèque</Link>
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div>
          <div className="relative overflow-hidden rounded-3xl">
            <Cover hue={r.hue} className="flex aspect-video items-center justify-center">
              {ok ? (media ? (
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink-950/70 to-transparent">
                  <button onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause' : 'Lecture'} className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-ink-950 shadow-2xl transition hover:scale-105">{playing ? <Pause size={30} /> : <Play size={30} className="ml-1" />}</button>
                  <div className="space-y-2 p-5 text-white"><div className="h-1.5 overflow-hidden rounded-full bg-white/25"><div className={cn('h-full rounded-full bg-gold-400', playing ? 'transition-[width] duration-[20s] ease-linear w-full' : 'w-[12%]')} /></div>
                    <div className="flex justify-between text-xs"><span>{playing ? 'Lecture en cours…' : '00:00'}</span><span>{r.meta.split('·')[0]}</span></div></div>
                </div>
              ) : (
                <div className="flex h-[88%] w-[62%] max-w-md flex-col gap-2.5 rounded-lg bg-white p-6 shadow-2xl sm:p-8">
                  <div className="h-3 w-2/3 rounded bg-ink-900" />{[100, 92, 96, 70, 100, 88, 60].map((w, i) => <div key={i} className="h-2 rounded bg-ink-100" style={{ width: `${w}%` }} />)}<div className="mt-2 h-14 rounded bg-gold-50" />{[95, 80].map((w, i) => <div key={i} className="h-2 rounded bg-ink-100" style={{ width: `${w}%` }} />)}
                </div>
              )) : <div className="absolute inset-0 flex items-center justify-center p-4 backdrop-blur-md"><LockedNotice access={r.access} plan={plan} /></div>}
            </Cover>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2"><AccessBadge access={r.access} /><Badge>{TYPE_META[r.type].label}</Badge>{r.tags.map(t => <Badge key={t} tone="blue">{t}</Badge>)}</div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{r.title}</h1>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-500"><span className="inline-flex items-center gap-1.5"><User size={14} />{r.author}</span><span className="inline-flex items-center gap-1.5"><Calendar size={14} />{fmtDate(r.date)}</span><span className="inline-flex items-center gap-1.5"><Eye size={14} />{r.views.toLocaleString('fr-FR')} consultations</span></div>
          <p className="mt-5 leading-relaxed text-ink-600">{r.description}</p>
        </div>

        <aside className="space-y-4 lg:pt-1">
          <Card className="p-5">
            <div className="mb-3 text-sm font-semibold">{r.meta}</div>
            {ok ? (<div className="space-y-2.5">
              <Button variant="gold" className="w-full" onClick={() => media ? setPlaying(true) : toast('Téléchargement en cours…', 'info')}>{media ? <><Play size={15} />Regarder</> : <><Download size={15} />Télécharger</>}</Button>
              <Button variant="outline" className="w-full" onClick={() => { setSaved(s => !s); toast(saved ? 'Retiré de vos favoris' : 'Ajouté à vos favoris') }}>{saved ? <><BookmarkCheck size={15} />Dans mes favoris</> : <><Bookmark size={15} />Ajouter aux favoris</>}</Button>
            </div>) : <Button variant="primary" className="w-full" onClick={() => navigate('/abonnements')}><Lock size={15} />Débloquer avec {r.access === 'vip' ? 'VIP' : 'Premium'}</Button>}
          </Card>
          {related.length > 0 && <Card className="p-5"><div className="mb-3 text-sm font-semibold">Ressources liées</div><div className="space-y-3">{related.map(x => <Link key={x.id} to={`/ressources/${x.id}`} className="block text-sm hover:text-gold-600"><div className="font-medium">{x.title}</div><div className="text-xs text-ink-400">{TYPE_META[x.type].label}</div></Link>)}</div></Card>}
        </aside>
      </div>
    </div>
  )
}
