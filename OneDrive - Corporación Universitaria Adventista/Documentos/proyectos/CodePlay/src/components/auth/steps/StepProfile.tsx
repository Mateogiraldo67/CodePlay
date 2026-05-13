import type { ChangeEvent } from 'react'
import { Input } from '../../ui/Input'
import { AvatarPicker } from '../../ui/AvatarPicker'
import { Button } from '../../ui/Button'
import type { SignupFormValues, SignupFormField } from '../SignupForm.schema'

interface StepProfileProps {
  values: Pick<SignupFormValues, 'username' | 'avatarId'> & { fullName?: string }
  errors: Partial<Record<SignupFormField, string>>
  isSubmitting: boolean
  onChange: (field: SignupFormField, value: string) => void
}

export function StepProfile({ values, errors, isSubmitting, onChange }: StepProfileProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input
        label="Nombre de usuario"
        type="text"
        value={values.username}
        errorMessage={errors.username}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange('username', e.target.value)}
        placeholder="jugador_123"
        autoComplete="username"
      />
      <Input
        label="Nombre completo (opcional)"
        type="text"
        value={values.fullName ?? ''}
        errorMessage={errors.fullName}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange('fullName', e.target.value)}
        placeholder="Tu nombre"
        autoComplete="name"
      />
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-white/80">Elige tu avatar</span>
        {errors.avatarId && (
          <span className="text-xs text-[#CE1126]">{errors.avatarId}</span>
        )}
        <AvatarPicker
          selectedId={values.avatarId}
          userXp={0}
          onChange={(avatarId: string) => onChange('avatarId', avatarId)}
        />
      </div>
      <Button type="submit" isLoading={isSubmitting} className="w-full mt-2">
        Crear cuenta
      </Button>
    </div>
  )
}
