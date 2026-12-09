import { useState, type FormEvent } from 'react'
import { ArrowRight, Eye, EyeOff, Globe2, Lock, Mail, ShieldCheck, Sparkles, Users, GraduationCap, Info } from 'lucide-react'
import { useStore } from '../store'
import { navigate } from '../router'
import { Button, Field, Input, cn } from '../ui'
import { Logo } from '../components/Shell'

export default function Login() {
  const { login } = useStore()
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = (e: string, p: string) => {
    setBusy(true); setErr('')
    setTimeout(() => {
      const r = login(e, p)
      setBusy(false)
      if (!r) return setErr('Identifiants non reconnus. Vérifiez votre adresse e-mail et votre mot de passe.')
      navigate(r === 'admin' ? '/admin' : '/dashboard')
    }, 700)
  }
  const onSubmit = (ev: FormEvent) => { ev.preventDefault(); submit(email, pw) }

  return (
    <div className="min-h-screen bg-ivory">
      <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
        {/* Panneau de marque */}
        <div className="relative hidden overflow-hidden bg-ink-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-400/15 blur-3xl" />
          <div className="absolute -left-32 top-1/3 h-[32rem] w-[32rem] rounded-full bg-[#5a1fd0]/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-[28rem] w-[28rem] rounded-full border border-white/10" />
          <div className="absolute -bottom-52 -left-40 h-[44rem] w-[44rem] rounded-full border border-white/5" />
          <Logo light />
          <div className="relative max-w-lg animate-fade-up">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Plateforme privée</p>
            <h2 className="font-display text-5xl uppercase leading-[1.1]">La communauté des entrepreneurs, apprenants et porteurs de projets <span className="text-gold-300">GCAP11</span>.</h2>
            <p className="mt-5 font-serif text-xl italic text-gold-200">Grande Conférence de l’Abondance et de la Prospérité · 19–22 novembre 2026 · Ouagadougou</p>
            <p className="mt-4 text-lg text-ink-200">Formations, ressources, annuaire, consultations d’experts et réseau : tout ce qui prolonge l’expérience GCAP11, en un seul espace.</p>
            <div className="mt-9 grid grid-cols-3 gap-4 text-sm">
              {[[GraduationCap, 'Formations', 'Gratuites, Premium, VIP'], [Users, 'Annuaire', 'Un réseau qualifié'], [Globe2, 'International', '10 pays représentés']].map(([I, t, d]) => {
                const Icon = I as typeof Users
                return <div key={t as string} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"><Icon size={20} className="mb-2 text-gold-300" /><div className="font-medium">{t as string}</div><div className="text-xs text-ink-300">{d as string}</div></div>
              })}
            </div>
          </div>
          <p className="relative text-xs text-ink-400">© 2026 GCAP · Communauté GCAP11 · Powered by <a href="https://www.rougatech.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-500 transition hover:text-gold-400">RougaTech</a></p>
        </div>

        {/* Formulaire */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-md animate-fade-up">
            <div className="mb-8 lg:hidden"><Logo /></div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-ink-950">Bienvenue dans votre espace GCAP</h1>
            <p className="mt-2 font-serif text-xl italic text-ink-500">Connectez-vous à votre communauté.</p>

            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <Field label="Adresse e-mail">
                <div className="relative"><Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
                  <Input type="email" required autoComplete="off" placeholder="vous@exemple.com" value={email} onChange={e => setEmail(e.target.value)} className="pl-10" /></div>
              </Field>
              <Field label="Mot de passe">
                <div className="relative"><Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
                  <Input type={show ? 'text' : 'password'} required autoComplete="off" placeholder="••••••••" value={pw} onChange={e => setPw(e.target.value)} className="pl-10 pr-10" />
                  <button type="button" onClick={() => setShow(s => !s)} aria-label="Afficher le mot de passe" className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-ink-400 hover:text-ink-700">{show ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
              </Field>
              {err && <p role="alert" className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 animate-fade-in">{err}</p>}
              <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? 'Connexion…' : <>Se connecter <ArrowRight size={16} /></>}</Button>
            </form>

          </div>
        </div>
      </div>
    </div>
  )
}
