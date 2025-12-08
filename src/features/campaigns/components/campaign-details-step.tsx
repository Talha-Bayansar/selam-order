import { useForm } from '@tanstack/react-form'
import { campaignDetailsSchema } from '../utils/campaign-schema'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import type { CampaignDetailsFormValues } from '../utils/campaign-schema'

interface CampaignDetailsStepProps {
  defaultValues?: Partial<CampaignDetailsFormValues>
  onNext: (data: CampaignDetailsFormValues) => void
  onBack?: () => void
}

export function CampaignDetailsStep({
  defaultValues,
  onNext,
  onBack,
}: CampaignDetailsStepProps) {
  const form = useForm({
    defaultValues: {
      name: defaultValues?.name || '',
      startDate: defaultValues?.startDate
        ? new Date(defaultValues.startDate).toISOString().split('T')[0]
        : '',
      endDate: defaultValues?.endDate
        ? new Date(defaultValues.endDate).toISOString().split('T')[0]
        : '',
      pickupDate: defaultValues?.pickupDate
        ? new Date(defaultValues.pickupDate).toISOString().split('T')[0]
        : '',
    },
    validators: {
      onSubmit: ({ value }) => {
        const result = campaignDetailsSchema.safeParse({
          name: value.name,
          startDate: new Date(value.startDate),
          endDate: new Date(value.endDate),
          pickupDate: new Date(value.pickupDate),
        })
        if (!result.success) {
          return result.error
        }
      },
    },
    onSubmit: async ({ value }) => {
      const validated = campaignDetailsSchema.parse({
        name: value.name,
        startDate: new Date(value.startDate),
        endDate: new Date(value.endDate),
        pickupDate: new Date(value.pickupDate),
      })
      onNext(validated)
    },
  })

  const today = new Date().toISOString().split('T')[0]

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
      className="space-y-6"
    >
      <FieldGroup>
        <form.Field
          name="name"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Campaign Name</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="text"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="E.g., Ramadan 2024 Sucuk Sale"
                  autoComplete="off"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />

        <form.Field
          name="startDate"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Start Date</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="date"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  min={today}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />

        <form.Field
          name="endDate"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid
            const startDate = form.state.values.startDate
            const minDate = startDate || today
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>End Date</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="date"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  min={minDate}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />

        <form.Field
          name="pickupDate"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid
            const endDate = form.state.values.endDate
            const minDate = endDate || today
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Pickup Date</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="date"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  min={minDate}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />
      </FieldGroup>

      <div className="flex gap-4 pt-4">
        {onBack && (
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            className="flex-1"
          >
            Back
          </Button>
        )}
        <Button type="submit" className="flex-1">
          Next: Add Products
        </Button>
      </div>
    </form>
  )
}
