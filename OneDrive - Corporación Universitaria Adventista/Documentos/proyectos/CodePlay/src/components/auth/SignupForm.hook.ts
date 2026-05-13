import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signupSchema } from './SignupForm.schema'
import type { SignupFormValues, SignupFormField } from './SignupForm.schema'
import { ROUTES } from '../../constants/routes'

const INITIAL_VALUES: SignupFormValues = {
  email: '',
  password: '',
  confirmPassword: '',
  username: '',
  fullName: '',
  avatarId: 'colibri',
}

export function useSignupForm() {
  const navigate = useNavigate()
  const [step, setStep] = useState<1 | 2>(1)
  const [values, setValues] = useState<SignupFormValues>(INITIAL_VALUES)
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<SignupFormField, string>>>({})
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(field: SignupFormField, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validateStep(stepNumber: 1 | 2): boolean {
    const fieldsToValidate: SignupFormField[] =
      stepNumber === 1
        ? ['email', 'password', 'confirmPassword']
        : ['username', 'avatarId']

    const partialResult = signupSchema.safeParse(values)
    if (partialResult.success) return true

    const relevantErrors: Partial<Record<SignupFormField, string>> = {}
    let hasErrors = false

    partialResult.error.issues.forEach((issue) => {
      const field = issue.path[0] as SignupFormField
      if (fieldsToValidate.includes(field)) {
        relevantErrors[field] = issue.message
        hasErrors = true
      }
    })

    if (hasErrors) {
      setFieldErrors(relevantErrors)
      return false
    }
    return true
  }

  function goToStepTwo() {
    if (validateStep(1)) setStep(2)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!validateStep(2)) return

    const result = signupSchema.safeParse(values)
    if (!result.success) return

    setIsSubmitting(true)
    setServerError(null)

    await new Promise((r) => setTimeout(r, 500))

    setIsSubmitting(false)
    navigate(ROUTES.DASHBOARD)
  }

  return {
    step,
    values,
    fieldErrors,
    serverError,
    isSubmitting,
    handleChange,
    goToStepTwo,
    handleSubmit,
  }
}
