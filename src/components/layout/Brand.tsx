import { Link } from 'react-router'
import { business } from '../../data/business'

export function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2 leading-tight sm:gap-3">
      <img src="/images/brand/eagle-brand-logo.webp" alt="" width={500} height={407} className="h-11 w-auto shrink-0 rounded-lg bg-white sm:h-16" />
      <span>
        <span className="block whitespace-nowrap font-serif text-base font-bold sm:text-xl">{business.name}</span>
        <span className="block text-[0.7rem] font-semibold">Since 1986</span>
      </span>
    </Link>
  )
}
