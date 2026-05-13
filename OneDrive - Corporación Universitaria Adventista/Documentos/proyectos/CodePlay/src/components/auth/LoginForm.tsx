import { useLoginForm } from './LoginForm.hook'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { GoogleAuthButton } from './GoogleAuthButton'

export function LoginForm() {
  const { values, fieldErrors, serverError, isSubmitting, handleChange, handleSubmit } =
    useLoginForm()

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 w-full">
      <Input
        label="Correo electrónico"
        type="email"
        value={values.email}
        errorMessage={fieldErrors.email}
        onChange={(e) => handleChange('email', e.target.value)}
        placeholder="tu@correo.com"
        autoComplete="email"
      />
      <Input
        label="Contraseña"
        type="password"
        value={values.password}
        errorMessage={fieldErrors.password}
        onChange={(e) => handleChange('password', e.target.value)}
        placeholder="Tu contraseña"
        autoComplete="current-password"
      />

      {serverError && (
        <p className="text-sm text-[#CE1126] font-medium text-center">{serverError}</p>
      )}

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        Ingresar
      </Button>

      <div className="flex items-center gap-3 my-1">
        <hr className="flex-1 border-white/20" />
        <span className="text-white/40 text-xs">o</span>
        <hr className="flex-1 border-white/20" />
      </div>

      <GoogleAuthButton />
    </form>
  )
}
