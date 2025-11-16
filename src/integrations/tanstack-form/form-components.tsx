import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { InputGroup, InputGroupInput } from '@/components/ui/input-group'
import { useFieldContext, useFormContext } from './form-hooks'
import { useStore } from '@tanstack/react-form'

import { Button } from '@/components/ui/button';



function ErrorMessages({
  errors,
}: {
  errors: Array<string | { message: string }>;
}) {
  return (
    <>
      {errors.map((error) => (
        <div
          key={typeof error === "string" ? error : error.message}
          className="text-red-500  text-xs font-bold"
        >
          {typeof error === "string" ? error : error.message}
        </div>
      ))}
    </>
  );
}

export function TsTextField({
  label,
  placeholder,
  description,
  addOn,
  type,
}: {
  label?: string
  placeholder?: string
  description?: string
  addOn?: React.ReactNode
  type?: React.HTMLInputTypeAttribute | undefined
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors);
  return (
    <Field>
      {label && <FieldLabel htmlFor={label}>{label}</FieldLabel>}
      <InputGroup>
        <InputGroupInput
          type={type || 'text'}
          value={field.state.value}
          placeholder={placeholder}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
        />
        {addOn}
      </InputGroup>
      {description && <FieldDescription>{description}</FieldDescription>}
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </Field>
  )
}
export function TsSubscribeButton({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const form = useFormContext();
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button type="submit" disabled={isSubmitting} className={className}>
          {label}
        </Button>
      )}
    </form.Subscribe>
  );
}