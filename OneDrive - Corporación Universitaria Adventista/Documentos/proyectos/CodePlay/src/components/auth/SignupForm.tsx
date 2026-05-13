import { motion, AnimatePresence } from 'framer-motion'
import { useSignupForm } from './SignupForm.hook'
import { StepBasicInfo } from './steps/StepBasicInfo'
import { StepProfile } from './steps/StepProfile'
import { GoogleAuthButton } from './GoogleAuthButton'

export function SignupForm() {
  const {
    step,
    values,
    fieldErrors,
    serverError,
    isSubmitting,
    handleChange,
    goToStepTwo,
    handleSubmit,
  } = useSignupForm()

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 w-full">
      <div className="flex gap-2 mb-2">
        {([1, 2] as const).map((s) => (
          <div
            key={s}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              s <= step ? 'bg-[#F5C518]' : 'bg-white/20'
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <StepBasicInfo
              values={values}
              errors={fieldErrors}
              onChange={handleChange}
              onNext={goToStepTwo}
            />
          </motion.div>
        ) : (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.25 }}
          >
            <StepProfile
              values={values}
              errors={fieldErrors}
              isSubmitting={isSubmitting}
              onChange={handleChange}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {serverError && (
        <p className="text-sm text-[#CE1126] font-medium text-center">{serverError}</p>
      )}

      {step === 1 && (
        <>
          <div className="flex items-center gap-3 my-1">
            <hr className="flex-1 border-white/20" />
            <span className="text-white/40 text-xs">o</span>
            <hr className="flex-1 border-white/20" />
          </div>
          <GoogleAuthButton />
        </>
      )}
    </form>
  )
}
