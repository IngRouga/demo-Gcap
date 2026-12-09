import { createContext, useCallback, useContext, useEffect, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { AlertTriangle, Check, CheckCircle2, Crown, Gem, Info, Inbox, Sparkles, X } from 'lucide-react'
import type { Access, PlanId } from './types'

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/* ───────── Boutons ───────── */
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'gold' | 'outline' | 'ghost' | 'danger' | 'soft'
  size?: 'sm' | 'md' | 'lg'
}
const BTN: Record<string, string> = {
  primary: 'bg-ink-900 text-white hover:bg-ink-700 shadow-sm shadow-ink-900/20',
  gold: 'bg-gradient-to-b from-[#ffe28a] via-gold-400 to-[#d8981e] text-ink-950 hover:brightness-105 shadow-sm shadow-gold-500/30 font-bold',
  outline: 'border border-ink-200 bg-white text-ink-800 hover:border-ink-400 hover:bg-ink-50',
  ghost: 'text-ink-700 hover:bg-ink-100/70',
  soft: 'bg-ink-50 text-ink-800 hover:bg-ink-100',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
}
const SZ = { sm: 'h-8 px-3 text-xs gap-1.5', md: 'h-10 px-4 text-sm gap-2', lg: 'h-12 px-6 text-sm gap-2' }
export function Button({ variant = 'primary', size = 'md', className, ...p }: BtnProps) {
  return (
    <button
      {...p}
      className={cn('inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none cursor-pointer whitespace-nowrap', BTN[variant], SZ[size], className)}
    />
  )
}

/* ───────── Badges ───────── */
export function Badge({ children, tone = 'neutral', className }: { children: ReactNode; tone?: 'neutral' | 'gold' | 'green' | 'red' | 'blue' | 'amber' | 'violet'; className?: string }) {
  const t = {
    neutral: 'bg-ink-50 text-ink-700 ring-ink-100', gold: 'bg-gold-50 text-gold-700 ring-gold-200', green: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    red: 'bg-rose-50 text-rose-700 ring-rose-100', blue: 'bg-sky-50 text-sky-700 ring-sky-100', amber: 'bg-amber-50 text-amber-700 ring-amber-100', violet: 'bg-violet-50 text-violet-700 ring-violet-100',
  }[tone]
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap', t, className)}>{children}</span>
}

export const ACCESS_LABEL: Record<Access, string> = { free: 'Gratuit', premium: 'Premium', vip: 'VIP' }
export function AccessBadge({ access, className }: { access: Access; className?: string }) {
  if (access === 'free') return <Badge tone="green" className={className}>Gratuit</Badge>
  if (access === 'premium') return <Badge tone="gold" className={className}><Gem size={11} /> Premium</Badge>
  return <Badge tone="violet" className={className}><Crown size={11} /> VIP</Badge>
}
export const PLAN_LABEL: Record<PlanId, string> = { standard: 'Standard', premium: 'Premium', vip: 'VIP' }
const RANK: Record<string, number> = { free: 0, standard: 0, premium: 1, vip: 2 }
export const canAccess = (plan: PlanId, access: Access) => RANK[plan] >= RANK[access]

/* ───────── Surfaces ───────── */
export function Card({ children, className, hover, onClick }: { children: ReactNode; className?: string; hover?: boolean; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={cn('rounded-2xl border border-ink-100 bg-white shadow-[0_1px_2px_rgba(15,31,64,0.04)]', hover && 'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink-900/8 hover:border-ink-200', onClick && 'cursor-pointer', className)}
    >
      {children}
    </div>
  )
}

export function PageHeader({ title, subtitle, actions, eyebrow }: { title: string; subtitle?: string; actions?: ReactNode; eyebrow?: string }) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between animate-fade-up">
      <div>
        {eyebrow && <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">{eyebrow}</p>}
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-950 sm:text-[2rem]">{title}</h1>
        {subtitle && <p className="mt-1.5 max-w-2xl text-[15px] text-ink-500">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

/* ───────── Avatar & couvertures ───────── */
/** Ramène n'importe quelle teinte dans la gamme violet → magenta de l'identité GCAP11. */
export const brandHue = (h: number) => 262 + (Math.abs(h) % 56)
export function Avatar({ name, hue = 215, src, size = 40, className }: { name: string; hue?: number; src?: string | null; size?: number; className?: string }) {
  const initials = name.split(/\s+/).filter(w => /^[A-Za-zÀ-ÿ]/.test(w) && !/^(Dr|Me)$/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase()
  if (src) return <img src={src} alt={name} style={{ width: size, height: size }} className={cn('shrink-0 rounded-full object-cover ring-2 ring-white', className)} />
  return (
    <div
      aria-label={name}
      style={{ width: size, height: size, fontSize: size * 0.38, background: `linear-gradient(135deg, hsl(${brandHue(hue)} 62% 26%), hsl(${brandHue(hue) + 22} 66% 42%))` }}
      className={cn('flex shrink-0 select-none items-center justify-center rounded-full font-semibold text-white ring-2 ring-white', className)}
    >
      {initials}
    </div>
  )
}

export function Cover({ hue, icon, className, children }: { hue: number; icon?: ReactNode; className?: string; children?: ReactNode }) {
  return (
    <div className={cn('relative overflow-hidden', className)} style={{ background: `linear-gradient(135deg, hsl(${brandHue(hue)} 70% 10%) 0%, hsl(${brandHue(hue)} 66% 22%) 55%, hsl(${brandHue(hue) + 24} 62% 36%) 100%)` }}>
      <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-gold-300/20 blur-2xl" />
      <div className="absolute -bottom-12 -left-6 h-36 w-36 rounded-full border border-white/10" />
      <div className="absolute -bottom-20 -left-14 h-52 w-52 rounded-full border border-white/10" />
      {icon && <div className="absolute inset-0 flex items-center justify-center text-white/85 [&>svg]:h-12 [&>svg]:w-12 [&>svg]:drop-shadow">{icon}</div>}
      {children}
    </div>
  )
}

/* ───────── États vides / chargement ───────── */
export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-white/60 px-6 py-14 text-center animate-fade-in">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-ink-50 text-ink-400"><Inbox size={22} /></div>
      <p className="font-display text-lg font-semibold text-ink-900">{title}</p>
      {text && <p className="mt-1 max-w-sm text-sm text-ink-500">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="animate-fade-in" aria-busy="true" aria-label="Chargement">
      <div className="shimmer mb-3 h-8 w-64 rounded-lg" />
      <div className="shimmer mb-8 h-4 w-96 max-w-full rounded" />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => <div key={i} className="shimmer h-56 rounded-2xl" />)}
      </div>
    </div>
  )
}

/* ───────── Formulaires ───────── */
const field = 'w-full rounded-xl border border-ink-200 bg-white px-3.5 text-sm text-ink-900 placeholder:text-ink-300 transition focus:border-gold-500 focus:outline-none focus:ring-4 focus:ring-gold-200/50'
export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-ink-400">{hint}</span>}
    </label>
  )
}
export const Input = (p: InputHTMLAttributes<HTMLInputElement>) => <input {...p} className={cn(field, 'h-11', p.className)} />
export const Select = (p: SelectHTMLAttributes<HTMLSelectElement>) => <select {...p} className={cn(field, 'h-11 pr-8', p.className)} />
export const Textarea = (p: TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...p} className={cn(field, 'min-h-24 py-3 resize-y', p.className)} />

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cn('relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors', checked ? 'bg-emerald-500' : 'bg-ink-200')}>
      <span className={cn('absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform', checked && 'translate-x-5')} />
    </button>
  )
}

export function Pills<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { value: T; label: string; count?: number }[] }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {options.map(o => (
        <button key={o.value} role="tab" aria-selected={value === o.value} onClick={() => onChange(o.value)}
          className={cn('cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-all', value === o.value ? 'border-ink-900 bg-ink-900 text-white shadow-sm' : 'border-ink-200 bg-white text-ink-600 hover:border-ink-400')}>
          {o.label}{o.count !== undefined && <span className={cn('ml-1.5 text-xs', value === o.value ? 'text-gold-300' : 'text-ink-400')}>{o.count}</span>}
        </button>
      ))}
    </div>
  )
}

/* ───────── Modale ───────── */
export function Modal({ open, onClose, title, children, footer, size = 'md' }: { open: boolean; onClose: () => void; title?: string; children: ReactNode; footer?: ReactNode; size?: 'sm' | 'md' | 'lg' }) {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open, onClose])
  if (!open) return null
  const w = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl' }[size]
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={cn('relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl animate-pop sm:rounded-3xl', w)}>
        {title && (
          <div className="flex items-start justify-between gap-4 border-b border-ink-100 px-6 py-4">
            <h2 className="font-display text-xl font-semibold text-ink-950">{title}</h2>
            <button onClick={onClose} aria-label="Fermer" className="cursor-pointer rounded-lg p-1.5 text-ink-400 hover:bg-ink-50 hover:text-ink-700"><X size={18} /></button>
          </div>
        )}
        <div className="overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="flex flex-col-reverse gap-2 border-t border-ink-100 bg-ink-50/50 px-6 py-4 sm:flex-row sm:justify-end">{footer}</div>}
      </div>
    </div>
  )
}

/* ───────── Toasts + confirmations globales ───────── */
interface ConfirmOpts { title: string; body: ReactNode; confirmLabel?: string; tone?: 'primary' | 'danger' | 'gold'; simulated?: boolean; onConfirm: () => void }
interface UICtx { toast: (msg: string, tone?: 'success' | 'info') => void; confirm: (o: ConfirmOpts) => void }
const Ctx = createContext<UICtx>(null!)
export const useUI = () => useContext(Ctx)

export function UIProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<{ id: number; msg: string; tone: string }[]>([])
  const [conf, setConf] = useState<ConfirmOpts | null>(null)
  const id = useRef(0)
  const toast = useCallback((msg: string, tone: 'success' | 'info' = 'success') => {
    const n = ++id.current
    setToasts(t => [...t, { id: n, msg, tone }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== n)), 3600)
  }, [])
  const confirm = useCallback((o: ConfirmOpts) => setConf(o), [])
  return (
    <Ctx.Provider value={{ toast, confirm }}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[200] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
        {toasts.map(t => (
          <div key={t.id} className="pointer-events-auto flex items-start gap-3 rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm shadow-xl shadow-ink-900/10 animate-pop">
            {t.tone === 'success' ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" /> : <Info size={18} className="mt-0.5 shrink-0 text-sky-500" />}
            <span className="text-ink-800">{t.msg}</span>
          </div>
        ))}
      </div>
      <Modal open={!!conf} onClose={() => setConf(null)} size="sm" title={conf?.title}
        footer={<>
          <Button variant="outline" onClick={() => setConf(null)}>Annuler</Button>
          <Button variant={conf?.tone === 'danger' ? 'danger' : conf?.tone === 'gold' ? 'gold' : 'primary'} onClick={() => { const c = conf; setConf(null); c?.onConfirm() }}>{conf?.confirmLabel ?? 'Confirmer'}</Button>
        </>}>
        <div className="space-y-3 text-sm text-ink-600">
          {conf?.body}
        </div>
      </Modal>
    </Ctx.Provider>
  )
}

export function SuccessPanel({ title, children, icon }: { title: string; children: ReactNode; icon?: ReactNode }) {
  return (
    <div className="text-center animate-pop">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">{icon ?? <Check size={30} />}</div>
      <h3 className="font-display text-2xl font-semibold text-ink-950">{title}</h3>
      <div className="mt-2 space-y-2 text-sm text-ink-600">{children}</div>
    </div>
  )
}
