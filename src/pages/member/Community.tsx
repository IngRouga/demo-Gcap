import { useState } from 'react'
import { Flag, Handshake, Heart, Lightbulb, Megaphone, MessageCircle, Pin, Send, TrendingUp, PenLine } from 'lucide-react'
import { useStore } from '../../store'
import { Avatar, Badge, Button, Card, EmptyState, PageHeader, Pills, Textarea, cn, useUI } from '../../ui'
import type { Post, PostKind } from '../../types'

const KIND: Record<PostKind, { label: string; tone: 'neutral' | 'gold' | 'green' | 'violet'; icon: React.ReactNode }> = {
  post: { label: 'Publication', tone: 'neutral', icon: <PenLine size={11} /> },
  announcement: { label: 'Annonce', tone: 'gold', icon: <Megaphone size={11} /> },
  opportunity: { label: 'Opportunité d’affaires', tone: 'green', icon: <Lightbulb size={11} /> },
  partnership: { label: 'Demande de partenariat', tone: 'violet', icon: <Handshake size={11} /> },
}

export default function Community() {
  const { posts, setPosts, profile } = useStore()
  const { toast } = useUI()
  const [filter, setFilter] = useState<'all' | PostKind>('all')
  const [text, setText] = useState('')
  const [kind, setKind] = useState<PostKind>('post')
  const list = [...posts].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned)).filter(p => filter === 'all' || p.kind === filter)

  const publish = () => {
    if (!text.trim()) return
    const p: Post = { id: 'p' + Date.now(), authorName: profile.fullName, authorTitle: profile.company, authorHue: profile.hue, authorPhoto: profile.photo, kind, content: text.trim(), when: 'À l’instant', likes: 0, liked: false, comments: [] }
    setPosts(x => [p, ...x]); setText(''); setFilter('all'); toast('Publication ajoutée au fil.')
  }
  const like = (id: string) => setPosts(x => x.map(p => p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p))
  const comment = (id: string, t: string) => setPosts(x => x.map(p => p.id === id ? { ...p, comments: [...p.comments, { id: 'c' + Date.now(), author: profile.fullName, text: t, when: 'À l’instant' }] } : p))
  const report = (id: string) => { setPosts(x => x.map(p => p.id === id ? { ...p, reported: true } : p)); toast('Signalement transmis à la modération.', 'info') }

  return (
    <>
      <PageHeader eyebrow="Réseau privé" title="Communauté" subtitle="Partagez, échangez et saisissez des opportunités avec les membres GCAP11." />
      <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex gap-3.5"><Avatar name={profile.fullName} src={profile.photo} hue={profile.hue} size={44} />
              <div className="flex-1 space-y-3">
                <Textarea value={text} onChange={e => setText(e.target.value)} placeholder="Partagez une actualité, une opportunité, une demande de partenariat…" className="!min-h-20 border-ink-100 bg-ink-50/50" />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">{(Object.keys(KIND) as PostKind[]).filter(k => k !== 'announcement').map(k => <button key={k} onClick={() => setKind(k)} className={cn('cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition', kind === k ? 'bg-ink-900 text-white' : 'bg-ink-50 text-ink-600 hover:bg-ink-100')}>{KIND[k].label}</button>)}</div>
                  <Button variant="gold" disabled={!text.trim()} onClick={publish}><Send size={14} />Publier</Button>
                </div>
              </div></div>
          </Card>
          <Pills value={filter} onChange={setFilter} options={[{ value: 'all', label: 'Tout' }, { value: 'announcement', label: 'Annonces' }, { value: 'opportunity', label: 'Opportunités' }, { value: 'partnership', label: 'Partenariats' }, { value: 'post', label: 'Publications' }]} />
          {list.length === 0 ? <EmptyState title="Rien à afficher" text="Soyez le premier à publier dans cette catégorie." /> : list.map(p => <PostCard key={p.id} p={p} onLike={() => like(p.id)} onComment={t => comment(p.id, t)} onReport={() => report(p.id)} />)}
        </div>
        <aside className="space-y-5">
          <Card className="p-5"><h3 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold"><TrendingUp size={16} className="text-gold-500" />Sujets du moment</h3>
            <div className="flex flex-wrap gap-2">{['#financement', '#export', '#agro', '#diaspora', '#fintech', '#mentorat'].map(t => <Badge key={t} tone="blue">{t}</Badge>)}</div></Card>
          <Card className="p-5"><h3 className="mb-3 font-display text-lg font-semibold">Règles de la communauté</h3>
            <ul className="space-y-2 text-sm text-ink-600">{['Bienveillance et respect', 'Pas de démarchage abusif', 'Informations vérifiables', 'Confidentialité des échanges'].map(r => <li key={r} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />{r}</li>)}</ul></Card>
        </aside>
      </div>
    </>
  )
}

function PostCard({ p, onLike, onComment, onReport }: { p: Post; onLike: () => void; onComment: (t: string) => void; onReport: () => void }) {
  const [open, setOpen] = useState(false)
  const [t, setT] = useState('')
  const k = KIND[p.kind]
  return (
    <Card className={cn('p-5 animate-fade-up', p.kind === 'announcement' && 'border-gold-200 bg-gradient-to-br from-gold-50/60 to-white')}>
      <div className="flex items-start gap-3.5">
        <Avatar name={p.authorName} src={p.authorPhoto} hue={p.authorHue} size={44} />
        <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-x-2 gap-y-1"><span className="font-semibold">{p.authorName}</span><Badge tone={k.tone}>{k.icon}{k.label}</Badge>{p.pinned && <Badge tone="gold"><Pin size={11} />Épinglé</Badge>}</div><div className="text-xs text-ink-400">{p.authorTitle} · {p.when}</div></div>
      </div>
      <p className="mt-3.5 whitespace-pre-line text-[15px] leading-relaxed text-ink-700">{p.content}</p>
      <div className="mt-4 flex items-center gap-1 border-t border-ink-100 pt-3 text-sm">
        <button onClick={onLike} aria-pressed={p.liked} className={cn('flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 transition hover:bg-rose-50', p.liked ? 'font-medium text-rose-600' : 'text-ink-500')}><Heart size={16} className={cn('transition-transform', p.liked && 'scale-110 fill-rose-500')} />{p.likes}</button>
        <button onClick={() => setOpen(o => !o)} className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-ink-500 transition hover:bg-ink-50"><MessageCircle size={16} />{p.comments.length}</button>
        <div className="flex-1" />
        <button onClick={onReport} disabled={p.reported} className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-ink-400 transition hover:bg-ink-50 disabled:cursor-default disabled:text-amber-600"><Flag size={13} />{p.reported ? 'Signalé' : 'Signaler'}</button>
      </div>
      {open && (
        <div className="mt-3 space-y-3 animate-fade-in">
          {p.comments.map(c => <div key={c.id} className="rounded-xl bg-ink-50 px-4 py-2.5 text-sm"><span className="font-semibold">{c.author}</span> <span className="text-xs text-ink-400">· {c.when}</span><p className="text-ink-700">{c.text}</p></div>)}
          <form onSubmit={e => { e.preventDefault(); if (t.trim()) { onComment(t.trim()); setT('') } }} className="flex gap-2"><input value={t} onChange={e => setT(e.target.value)} placeholder="Écrire un commentaire…" className="h-10 flex-1 rounded-xl border border-ink-200 px-3.5 text-sm focus:border-gold-500 focus:outline-none focus:ring-4 focus:ring-gold-200/50" /><Button size="md" disabled={!t.trim()}>Envoyer</Button></form>
        </div>
      )}
    </Card>
  )
}
