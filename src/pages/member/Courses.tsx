import { useState } from 'react'
import { ArrowLeft, BarChart3, Check, ChevronDown, Clock, Layers, Lock, PlayCircle, Search, Users, ShieldCheck, Gem, Target, GraduationCap } from 'lucide-react'
import { useStore } from '../../store'
import { INSTRUCTORS } from '../../data/mock'
import { Link, navigate } from '../../router'
import { AccessBadge, Avatar, Badge, Button, Card, Cover, EmptyState, Modal, PageHeader, Pills, SuccessPanel, canAccess, cn, useUI, PLAN_LABEL } from '../../ui'
import type { Access, Course } from '../../types'

const instr = (id: string) => INSTRUCTORS.find(i => i.id === id)!

export function Courses() {
  const { courses, enrolled } = useStore()
  const [f, setF] = useState<'all' | Access>('all')
  const [q, setQ] = useState('')
  const list = courses.filter(c => c.published && (f === 'all' || c.access === f) && (c.title + instr(c.instructorId).name + c.category).toLowerCase().includes(q.toLowerCase()))
  const count = (a: Access) => courses.filter(c => c.published && c.access === a).length
  return (
    <>
      <PageHeader eyebrow="Apprendre" title="Formations" subtitle="Un catalogue de parcours animés par des experts du réseau : gratuits, Premium et VIP." />
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <Pills value={f} onChange={setF} options={[{ value: 'all', label: 'Toutes', count: courses.filter(c => c.published).length }, { value: 'free', label: 'Gratuites', count: count('free') }, { value: 'premium', label: 'Premium', count: count('premium') }, { value: 'vip', label: 'VIP', count: count('vip') }]} />
        <div className="relative w-full lg:w-72"><Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher une formation…" className="h-10 w-full rounded-xl border border-ink-200 bg-white pl-10 pr-3 text-sm focus:border-gold-500 focus:outline-none focus:ring-4 focus:ring-gold-200/50" /></div>
      </div>
      {list.length === 0 ? <EmptyState title="Aucune formation trouvée" text="Essayez un autre filtre ou une autre recherche." action={<Button variant="outline" onClick={() => { setF('all'); setQ('') }}>Réinitialiser</Button>} /> : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((c, i) => (
            <Card key={c.id} hover onClick={() => navigate(`/formations/${c.id}`)} className="group flex flex-col overflow-hidden animate-fade-up" >
              <div style={{ animationDelay: `${i * 40}ms` }} className="contents">
                <Cover hue={c.hue} icon={<GraduationCap />} className="h-40">
                  <div className="absolute left-4 top-4"><AccessBadge access={c.access} className="!bg-white/95" /></div>
                  {enrolled.includes(c.id) && <div className="absolute right-4 top-4"><Badge tone="green"><Check size={11} />Inscrit</Badge></div>}
                  <div className="absolute inset-x-4 bottom-3 text-[11px] font-medium uppercase tracking-wider text-white/80">{c.category}</div>
                </Cover>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-semibold leading-snug text-ink-950 group-hover:text-gold-600">{c.title}</h3>
                  <p className="mt-1 text-sm text-ink-500">{instr(c.instructorId).name}</p>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink-600">{c.description}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-3 text-xs text-ink-500">
                    <span className="inline-flex items-center gap-1"><Layers size={13} />{c.program.length} modules</span>
                    <span className="inline-flex items-center gap-1"><Clock size={13} />{c.duration}</span>
                    <span className="font-semibold text-ink-900">{c.price ?? 'Inclus'}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  )
}

export function CourseDetail({ id }: { id: string }) {
  const { courses, plan, enrolled, enroll } = useStore()
  const { toast } = useUI()
  const c = courses.find(x => x.id === id)
  const [open, setOpen] = useState<number | null>(0)
  const [gate, setGate] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [done, setDone] = useState(false)
  if (!c || !c.published) return <EmptyState title="Formation introuvable" action={<Button onClick={() => navigate('/formations')}>Retour au catalogue</Button>} />
  const ins = instr(c.instructorId)
  const ok = canAccess(plan, c.access)
  const isIn = enrolled.includes(c.id)
  const onEnroll = () => { if (isIn) return toast('Ouverture du lecteur de formation…', 'info'); ok ? setConfirm(true) : setGate(true) }
  const lessons = c.program.reduce((s, m) => s + m.lessons, 0)

  return (
    <div className="animate-fade-up">
      <Link to="/formations" className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-900"><ArrowLeft size={15} />Toutes les formations</Link>
      <Cover hue={c.hue} icon={<GraduationCap />} className="mb-8 rounded-3xl">
        <div className="relative z-10 px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="mb-4 flex flex-wrap gap-2"><AccessBadge access={c.access} className="!bg-white/95" /><Badge className="!bg-white/15 !text-white !ring-white/20">{c.category}</Badge><Badge className="!bg-white/15 !text-white !ring-white/20"><BarChart3 size={11} />{c.level}</Badge></div>
          <h1 className="max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-5xl">{c.title}</h1>
          <p className="mt-3 text-ink-100">avec {ins.name}</p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-ink-100"><span className="inline-flex items-center gap-1.5"><Layers size={15} />{c.program.length} modules · {lessons} leçons</span><span className="inline-flex items-center gap-1.5"><Clock size={15} />{c.duration}</span><span className="inline-flex items-center gap-1.5"><Users size={15} />{c.students.toLocaleString('fr-FR')} inscrits</span></div>
        </div>
      </Cover>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-8">
          <section><h2 className="mb-3 font-display text-2xl font-semibold">À propos de cette formation</h2><p className="leading-relaxed text-ink-600">{c.description}</p></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold">Objectifs d’apprentissage</h2>
            <ul className="grid gap-3 sm:grid-cols-2">{c.objectives.map(o => <li key={o} className="flex gap-3 rounded-xl border border-ink-100 bg-white p-4 text-sm text-ink-700"><Target size={18} className="mt-0.5 shrink-0 text-gold-500" />{o}</li>)}</ul></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold">Programme</h2>
            <div className="divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100 bg-white">
              {c.program.map((m, i) => (
                <div key={m.title}>
                  <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left hover:bg-ink-50/60">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-sm font-semibold text-gold-300">{i + 1}</span>
                    <span className="flex-1"><span className="block font-medium text-ink-900">{m.title}</span><span className="text-xs text-ink-500">{m.lessons} leçons · {m.duration}</span></span>
                    <ChevronDown size={18} className={cn('text-ink-400 transition-transform', open === i && 'rotate-180')} />
                  </button>
                  {open === i && <ul className="space-y-2 bg-ink-50/50 px-5 py-4 pl-[4.5rem] text-sm text-ink-600 animate-fade-in">{Array.from({ length: Math.min(m.lessons, 4) }).map((_, k) => <li key={k} className="flex items-center gap-2">{ok ? <PlayCircle size={15} className="text-gold-500" /> : <Lock size={14} className="text-ink-300" />}Leçon {k + 1} — {['Introduction et cadrage', 'Concepts clés', 'Étude de cas', 'Exercice pratique'][k]}</li>)}{m.lessons > 4 && <li className="text-xs text-ink-400">+ {m.lessons - 4} autres leçons</li>}</ul>}
                </div>
              ))}
            </div></section>
          <section><h2 className="mb-3 font-display text-2xl font-semibold">Votre formateur</h2>
            <Card className="flex flex-col gap-4 p-6 sm:flex-row"><Avatar name={ins.name} hue={ins.hue} size={72} /><div><div className="font-display text-xl font-semibold">{ins.name}</div><div className="text-sm text-gold-600">{ins.title} · {ins.country}</div><p className="mt-2 text-sm leading-relaxed text-ink-600">{ins.bio}</p></div></Card></section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Card className="p-6">
            <div className="font-display text-3xl font-semibold">{c.price ?? 'Gratuit'}<span className="ml-2 text-sm font-normal text-ink-400">{c.price ? '' : ''}</span></div>
            <div className="mt-4 rounded-xl bg-ink-50 p-4 text-sm">
              <div className="mb-2 flex items-center gap-2 font-semibold text-ink-900"><ShieldCheck size={16} className="text-gold-500" />Conditions d’accès</div>
              <p className="text-ink-600">{c.access === 'free' ? 'Accessible à tous les membres, dès la formule Standard.' : c.access === 'premium' ? 'Réservé aux membres Premium et VIP.' : 'Exclusivité des membres VIP.'}</p>
              <p className={cn('mt-2 flex items-center gap-1.5 text-xs font-medium', ok ? 'text-emerald-600' : 'text-amber-600')}>{ok ? <><Check size={13} />Inclus dans votre formule {PLAN_LABEL[plan]}</> : <><Lock size={13} />Non inclus dans votre formule {PLAN_LABEL[plan]}</>}</p>
            </div>
            <Button size="lg" variant={ok ? 'gold' : 'primary'} className="mt-4 w-full" onClick={onEnroll}>{isIn ? 'Continuer la formation' : ok ? 'S’inscrire à la formation' : <><Lock size={15} />S’inscrire</>}</Button>
            <ul className="mt-5 space-y-2 text-sm text-ink-600">{['Accès illimité aux modules', 'Supports téléchargeables', 'Attestation de suivi GCAP', 'Questions au formateur'].map(x => <li key={x} className="flex items-center gap-2"><Check size={14} className="text-emerald-500" />{x}</li>)}</ul>
          </Card>
        </aside>
      </div>

      <AccessGate open={gate} onClose={() => setGate(false)} course={c} />
      <Modal open={confirm || done} onClose={() => { setConfirm(false); setDone(false) }} size="sm" title={done ? undefined : 'Confirmer l’inscription'}
        footer={!done ? <><Button variant="outline" onClick={() => setConfirm(false)}>Annuler</Button><Button variant="gold" onClick={() => { enroll(c.id); setConfirm(false); setDone(true) }}>Confirmer l’inscription</Button></> : <Button onClick={() => setDone(false)}>Fermer</Button>}>
        {done ? <SuccessPanel title="Inscription confirmée"><p>Vous êtes inscrit(e) à « {c.title} ».</p></SuccessPanel>
          : <div className="space-y-3 text-sm text-ink-600"><p>Vous allez vous inscrire à <strong className="text-ink-900">{c.title}</strong>.</p></div>}
      </Modal>
    </div>
  )
}

function AccessGate({ open, onClose, course }: { open: boolean; onClose: () => void; course: Course }) {
  const { plan } = useStore()
  const need = course.access === 'vip' ? 'VIP' : 'Premium'
  return (
    <Modal open={open} onClose={onClose} size="sm" title="Accès requis"
      footer={<><Button variant="outline" onClick={onClose}>Plus tard</Button><Button variant="gold" onClick={() => { onClose(); navigate('/abonnements') }}><Gem size={15} />Voir les formules</Button></>}>
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold-50 text-gold-600"><Lock size={24} /></div>
        <p className="text-ink-700">La formation <strong>« {course.title} »</strong> est réservée aux membres <strong>{need}</strong>.</p>
        <p className="mt-2 text-sm text-ink-500">Votre formule actuelle : Membre {PLAN_LABEL[plan]}.</p>
        
      </div>
    </Modal>
  )
}
