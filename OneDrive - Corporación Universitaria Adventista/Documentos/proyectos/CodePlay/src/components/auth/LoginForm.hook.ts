import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginSchema } from './LoginForm.schema'
import type { LoginFormValues } from './LoginForm.schema'
import { ROUTES } from '../../constants/routes'

export function useLoginForm() {
  const navigate = useNavigate()
  const [values, setValues] = useState<LoginFormValues>({ email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState<Partial<LoginFormValues>>({})
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(field: keyof LoginFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setServerError(null)

    const result = loginSchema.safeParse(values)
    if (!result.success) {
      const errors: Partial<LoginFormValues> = {}
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof LoginFormValues
        errors[field] = issue.message
      })
      setFieldErrors(errors)
      return
    }

    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 400))
    setIsSubmitting(false)
    navigate(ROUTES.DASHBOARD)
  }

  return { values, fieldErrors, serverError, isSubmitting, handleChange, handleSubmit }
}
