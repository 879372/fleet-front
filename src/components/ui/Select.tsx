import { forwardRef, type SelectHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, error, ...props },
  ref,
) {
  return (
    <select
      ref={ref}
      className={cn(
        'w-full rounded-2xl border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-cyan-500',
        error ? 'border-rose-300' : 'border-slate-200',
        className,
      )}
      {...props}
    />
  )
})
