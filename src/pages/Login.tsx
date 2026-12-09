import { useState, type FormEvent } from 'react'
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { useStore } from '../store'
import { navigate } from '../router'
import { Button, Field, Input } from '../ui'
import { Logo } from '../components/Shell'

/** Page de connexion : un en-tête en haut, le formulaire (e-mail + mot de passe) en dessous. */
function Header() {
  return (
    <header className="text-center">
      <div className="mb-10 flex justify-center"><Logo light /></div>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">Plateforme privée</p>
      <h1 className="font-display text-3xl uppercase leading-snug text-white sm:text-4xl">
        La communauté des entrepreneurs, apprenants et porteurs de projets <span className="text-gold-300">Africains</span>.
      </h1>
    </header>
  )
}

export default function Login() {
  const { login } = useStore()
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    setBusy(true); setErr('')
    setTimeout(() => {
      const r = login(email, pw)
      setBusy(false)
      if (!r) return setErr('Identifiants non reconnus. Vérifiez votre adresse e-mail et votre mot de passe.')
      navigate(r === 'admin' ? '/admin' : '/dashboard')
    }, 700)
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden bg-ink-950 px-5 py-12 sm:py-16">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[#5a1fd0]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-24 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />

      <main className="relative my-auto w-full max-w-lg animate-fade-up">
        <Header />

        <form onSubmit={onSubmit} className="mt-10 space-y-4 rounded-3xl border border-white/10 bg-ivory p-6 shadow-2xl shadow-black/30 sm:p-8">
          <div className="pb-2 text-center">
            <h2 className="font-display text-2xl uppercase text-ink-950">Bienvenue dans votre espace GCAP</h2>
            <p className="mt-1 font-serif text-lg italic text-ink-500">Connectez-vous à votre communauté.</p>
          </div>
          <Field label="Adresse e-mail">
            <div className="relative"><Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
              <Input type="email" required autoComplete="username" placeholder="vous@exemple.com" value={email} onChange={e => setEmail(e.target.value)} className="pl-10" /></div>
          </Field>
          <Field label="Mot de passe">
            <div className="relative"><Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
              <Input type={show ? 'text' : 'password'} required autoComplete="current-password" placeholder="••••••••" value={pw} onChange={e => setPw(e.target.value)} className="pl-10 pr-10" />
              <button type="button" onClick={() => setShow(s => !s)} aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-ink-400 hover:text-ink-700">{show ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
          </Field>
          {err && <p role="alert" className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 animate-fade-in">{err}</p>}
          <Button type="submit" variant="gold" size="lg" className="w-full" disabled={busy}>{busy ? 'Connexion…' : <>Se connecter <ArrowRight size={16} /></>}</Button>
        </form>
      </main>

      <p className="relative mt-10 text-center text-xs text-ink-300">
        © 2026 GCAP · Powered by <a href="https://www.rougatech.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-300 transition hover:text-gold-200">RougaTech</a>
      </p>
    </div>
  )
}
