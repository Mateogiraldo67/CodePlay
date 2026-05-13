import type { ChangeEvent } from 'react'
import { Input } from '../../ui/Input'
import type { SignupFormValues, SignupFormField } from '../SignupForm.schema'

interface StepBasicInfoProps {
  values: Pick<SignupFormValues, 'email' | 'password' | 'confirmPassword'>
  errors: Partial<Record<SignupFormField, string>>
  onChange: (field: SignupFormField, value: string) => void
  onNext: () => void
}

export function StepBasicInfo({ values, errors, onChange, onNext }: StepBasicInfoProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input
        label="Correo electrónico"
        type="email"
        value={values.email}
        errorMessage={errors.email}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange('email', e.target.value)}
        placeholder="tu@correo.com"
        autoComplete="email"
      />
      <Input
        label="Contraseña"
        type="password"
        value={values.password}
        errorMessage={errors.password}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange('password', e.target.value)}
        placeholder="Mínimo 8 caracteres"
        autoComplete="new-password"
      />
      <Input
        label="Confirmar contraseña"
        type="password"
        value={values.confirmPassword}
        errorMessage={errors.confirmPassword}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange('confirmPassword', e.target.value)}
        placeholder="Repite tu contraseña"
        autoComplete="new-password"
      />
      <button
        type="button"
        onClick={onNext}
        className="w-full mt-2 py-3 rounded-xl bg-[#F5C518] text-[#0D1B2A] font-bold text-base hover:bg-yellow-400 transition-colors"
      >
        Continuar →
      </button>
    </div>
  )
}
