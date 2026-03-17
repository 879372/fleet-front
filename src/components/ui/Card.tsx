import type { PropsWithChildren } from 'react'
import { cn } from '../../utils/cn'

interface CardProps extends PropsWithChildren {
  className?: string
}

export function Card({ children, className }: CardProps) {
  return (
    <section
      className={cn(
        'rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-xl shadow-slate-950/5 backdrop-blur',
        className,
      )}
    >
      {children}
    </section>
  )
}
