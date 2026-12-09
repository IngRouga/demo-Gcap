import { ArrowRight, BookOpenCheck, CalendarClock, Gem, GraduationCap, Library, MapPin, Megaphone, MessagesSquare, Building2, Sparkles, Briefcase } from 'lucide-react'
import { useStore } from '../../store'
import { Link, navigate } from '../../router'
import { AccessBadge, Avatar, Badge, Button, Card, Cover, PLAN_LABEL } from '../../ui'
import { StatCard, TYPE_META, fmtDate } from '../../components/common'

export default function Dashboard() {
  const { profile, plan, resources, courses, posts, bookings, enrolled } = useStore()
  const pubRes = resources.filter(r => r.published)
  const pubCourses = courses.filter(c => c.published)
  const announcements = posts.filter(p => p.kind === 'announcement')
  const recent = [...pubRes].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4)
  const filled = [profile.fullName, profile.bio, profile.country, profile.city, profile.company, profile.title, profile.sector, profile.website, profile.linkedin, profile.photo].filter(Boolean).length
  const pct = Math.round((filled / 10) * 100)
  const first = profile.fullName.split(' ')[0]

  return (
    <div className="space-y-8">
      {/* Bandeau de bienvenue + résumé de profil */}
      <section className="relative overflow-hidden rounded-3xl bg-ink-950 p-6 text-white shadow-xl shadow-ink-900/15 sm:p-8 animate-fade-up">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="absolute -bottom-24 right-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <Avatar name={profile.fullName} src={profile.photo} hue={profile.hue} size={76} className="!ring-gold-400/60" />
            <div>
              <p className="text-sm text-gold-300">Bienvenue sur GCAP</p>
              <h1 className="font-display text-3xl font-semibold sm:text-4xl">Bonjour, {first}</h1>
              <p className="mt-1 text-sm text-ink-200">{profile.title} · {profile.company}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-ink-300">
                <span className="inline-flex items-center gap-1"><MapPin size={12} />{profile.city}, {profile.country}</span>
                <span className="inline-flex items-center gap-1"><Building2 size={12} />{profile.sector}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <Link to="/abonnements" className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-4 py-2 text-sm font-semibold text-ink-950 shadow-lg shadow-gold-500/20 transition hover:bg-gold-300"><Gem size={15} />Membre {PLAN_LABEL[plan]}</Link>
            <div className="w-full min-w-52 rounded-xl bg-white/10 px-4 py-3 sm:w-auto">
              <div className="mb-1.5 flex justify-between text-xs"><span className="text-ink-200">Profil complété</span><span className="font-semibold text-gold-300">{pct} %</span></div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gold-400 transition-all duration-700" style={{ width: `${pct}%` }} /></div>
              {pct < 100 && <Link to="/profil" className="mt-2 inline-flex items-center gap-1 text-xs text-ink-200 hover:text-white">Compléter mon profil <ArrowRight size={12} /></Link>}
            </div>
          </div>
        </div>
      </section>

      {/* Indicateurs */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { i: <Library size={20} />, l: 'Ressources disponibles', v: pubRes.length, h: `${pubRes.filter(r => r.access === 'free').length} en accès libre`, t: 'ink' as const, to: '/ressources' },
          { i: <GraduationCap size={20} />, l: 'Formations disponibles', v: pubCourses.length, h: `${enrolled.length} inscription(s) en cours`, t: 'gold' as const, to: '/formations' },
          { i: <MessagesSquare size={20} />, l: 'Activité communauté', v: posts.length + 18, h: 'publications cette semaine', t: 'green' as const, to: '/communaute' },
          { i: <CalendarClock size={20} />, l: 'Consultations à venir', v: bookings.length, h: bookings[0] ? `Prochaine : ${bookings[0].slot}` : 'Aucune réservation', t: 'violet' as const, to: '/consultations' },
        ].map((s, k) => (
          <Link key={s.l} to={s.to} className="block animate-fade-up" style={{ animationDelay: `${k * 60}ms` }}><StatCard icon={s.i} label={s.l} value={s.v} hint={s.h} tone={s.t} /></Link>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="min-w-0 space-y-6 xl:col-span-2">
          {/* Annonces */}
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between"><h2 className="flex items-center gap-2 font-display text-xl font-semibold"><Megaphone size={18} className="text-gold-500" />Annonces à la une</h2><Link to="/communaute" className="text-sm font-medium text-ink-500 hover:text-ink-900">Tout voir</Link></div>
            <div className="space-y-3">
              {announcements.map(a => (
                <Link key={a.id} to="/communaute" className="block rounded-xl border border-gold-100 bg-gradient-to-r from-gold-50/80 to-white p-4 transition hover:border-gold-300">
                  <div className="mb-1.5 flex items-center gap-2"><Badge tone="gold">Annonce</Badge><span className="text-xs text-ink-400">{a.authorName} · {a.when}</span></div>
                  <p className="line-clamp-2 text-sm text-ink-700">{a.content}</p>
                </Link>
              ))}
            </div>
          </Card>

          {/* Ressources récentes */}
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between"><h2 className="flex items-center gap-2 font-display text-xl font-semibold"><BookOpenCheck size={18} className="text-gold-500" />Ressources récemment ajoutées</h2><Link to="/ressources" className="text-sm font-medium text-ink-500 hover:text-ink-900">Bibliothèque</Link></div>
            <div className="divide-y divide-ink-100">
              {recent.map(r => (
                <Link key={r.id} to={`/ressources/${r.id}`} className="group flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                  <Cover hue={r.hue} icon={<span className="[&>svg]:!h-5 [&>svg]:!w-5">{TYPE_META[r.type].icon}</span>} className="h-12 w-12 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold text-ink-900 group-hover:text-gold-600">{r.title}</div><div className="text-xs text-ink-500">{TYPE_META[r.type].label} · {r.meta} · {fmtDate(r.date)}</div></div>
                  <AccessBadge access={r.access} />
                </Link>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold"><CalendarClock size={18} className="text-gold-500" />Consultations à venir</h2>
            {bookings.length === 0 ? <p className="text-sm text-ink-500">Aucune consultation réservée.</p> : bookings.slice(0, 3).map(b => (
              <div key={b.id} className="mb-3 rounded-xl bg-ink-50 p-3.5 last:mb-0"><div className="text-sm font-semibold">{b.consultantName}</div><div className="text-xs text-ink-500">{b.slot} · {b.duration}</div></div>
            ))}
            <Button variant="outline" size="sm" className="mt-4 w-full" onClick={() => navigate('/consultations')}>Réserver une consultation</Button>
          </Card>

          <Card className="p-6">
            <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold"><Briefcase size={18} className="text-gold-500" />Mes formations</h2>
            {enrolled.map((id, i) => { const c = courses.find(x => x.id === id); if (!c) return null; const p = [35, 12, 0][i] ?? 0
              return (
                <Link key={id} to={`/formations/${id}`} className="mb-3 block rounded-xl border border-ink-100 p-3.5 transition hover:border-ink-300 last:mb-0"><div className="text-sm font-semibold">{c.title}</div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-100"><div className="h-full rounded-full bg-gold-400" style={{ width: `${p}%` }} /></div><div className="mt-1 text-xs text-ink-400">{p} % complété</div></Link>)
            })}
          </Card>

          {plan === 'standard' && (
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 p-6 text-ink-950">
              <Sparkles className="mb-3" size={22} />
              <h3 className="font-display text-xl font-semibold">Passez à Premium</h3>
              <p className="mt-1 text-sm text-ink-900/80">Débloquez les ressources Premium et une sélection de formations en ligne.</p>
              <Button className="mt-4" onClick={() => navigate('/abonnements')}>Découvrir les formules</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
