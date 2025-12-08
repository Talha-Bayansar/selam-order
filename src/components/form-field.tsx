import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

interface FormFieldProps {
  label: string
  name: string
  value: string | number
  onChange: (value: string) => void
  onBlur?: () => void
  error?:
    | string
    | string[]
    | Array<{ message?: string } | undefined>
    | undefined
  type?: 'text' | 'number' | 'email' | 'password' | 'date'
  placeholder?: string
  autoComplete?: string
  step?: string
  min?: string
  className?: string
}

export function FormField({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  type = 'text',
  placeholder,
  autoComplete,
  step,
  min,
  className,
}: FormFieldProps) {
  const isInvalid = !!error

  // Normalize error format for FieldError component
  // FieldError expects Array<{ message?: string } | undefined>
  const normalizedErrors: Array<{ message?: string } | undefined> | undefined =
    !error
      ? undefined
      : Array.isArray(error)
        ? (error.filter(
            (e): e is { message?: string } =>
              typeof e === 'object' && e !== null && 'message' in e,
          ) as Array<{ message?: string } | undefined>)
        : typeof error === 'string'
          ? [{ message: error }]
          : undefined

  return (
    <Field data-invalid={isInvalid} className={className}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        onBlur={onBlur}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={isInvalid}
        placeholder={placeholder}
        autoComplete={autoComplete}
        step={step}
        min={min}
      />
      {isInvalid && normalizedErrors && (
        <FieldError errors={normalizedErrors} />
      )}
    </Field>
  )
}
