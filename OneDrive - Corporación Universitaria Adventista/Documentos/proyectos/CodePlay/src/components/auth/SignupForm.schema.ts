import { z } from 'zod'

export const signupSchema = z
  .object({
    email: z.string().email('Ingresa un correo válido'),
    password: z.string().min(8, 'Mínimo 8 caracteres'),
    confirmPassword: z.string(),
    username: z
      .string()
      .min(3, 'Mínimo 3 caracteres')
      .max(20, 'Máximo 20 caracteres')
      .regex(/^[a-zA-Z0-9_]+$/, 'Solo letras, números y guión bajo'),
    fullName: z.string().min(2, 'Ingresa tu nombre completo').optional(),
    avatarId: z.string().min(1, 'Selecciona un avatar'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  })

export type SignupFormValues = z.infer<typeof signupSchema>
export type SignupFormField = 'email' | 'password' | 'confirmPassword' | 'username' | 'fullName' | 'avatarId'
