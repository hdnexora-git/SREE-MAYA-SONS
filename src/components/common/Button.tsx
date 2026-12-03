import type { ReactNode } from 'react'
import { Link } from 'react-router'

const styles = {
  gold: 'bg-gold text-navy hover:bg-[#ffd47a]',
  bronze: 'bg-bronze text-white hover:bg-[#744806]',
  outline: 'border border-white/70 text-white hover:bg-white hover:text-navy',
  white: 'bg-white text-navy hover:bg-cream',
}

interface Props { to: string; variant?: keyof typeof styles; children: ReactNode; className?: string }

/** Site paths use the router. Phone and map links use a normal link. */
export function Button({ to, variant = 'gold', children, className = 'inline-flex' }: Props) {
  const cls = `${className} min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors ${styles[variant]}`
  if (to.startsWith('/')) return <Link to={to} className={cls}>{children}</Link>
  const external = to.startsWith('http')
  return <a href={to} className={cls} {...(external && { target: '_blank', rel: 'noreferrer' })}>{children}</a>
}
