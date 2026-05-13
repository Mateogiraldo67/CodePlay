import type { InputHTMLAttributes } from 'react'
import { forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  errorMessage?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, errorMessage, id, className = '', ...rest }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label htmlFor={inputId} className="text-sm font-semibold text-white/80">
            {label}
          </label>
        )}
        <input
          {...rest}
          id={inputId}
          ref={ref}
          className={`
            w-full px-4 py-2.5 rounded-xl bg-white/10 border text-white placeholder:text-white/40
            focus:outline-none focus:ring-2 focus:ring-[#F5C518] transition-all duration-200
            ${errorMessage ? 'border-[#CE1126]' : 'border-white/20 focus:border-[#F5C518]'}
            ${className}
          `}
        />
        {errorMessage && (
          <span className="text-xs text-[#CE1126] font-medium">{errorMessage}</span>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
