import { Card, CardContent } from '@/components/ui/card'
import { InputGroupAddon } from '@/components/ui/input-group'
import { useAppForm } from '@/integrations/tanstack-form/form-hooks'
import { cn } from '@/lib/utils'
import { LoginFormSchema } from '@/schema/validator/auth-validator'
import { Link } from '@tanstack/react-router'
import { Eye } from 'lucide-react'
import z from 'zod'

type Props = {
  className?: string
}

export default function SignUp({ className, ...props }: Props) {
  const form = useAppForm({
    defaultValues: {
      phone: '',
      password: '',
    } as z.infer<typeof LoginFormSchema>,
     validators: {
      onChange: LoginFormSchema,

    },
    onSubmit: (data) => {
      console.log(data)
    },
  })
  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card className="shadow-none border-none bg-background p-0">
        <h1 className="text-xl font-semibold mx-auto"> Sign Up</h1>
        <CardContent className="p-0">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              form.handleSubmit()
            }}
          >
            <div className="flex flex-col gap-6 bg-secondary p-6 rounded-lg">
              <div className="grid gap-3">
                <form.AppField name="phone">
                  {(field) => (
                    <field.TsTextField
                      label="Phone"
                      addOn={<InputGroupAddon>+88</InputGroupAddon>}
                      placeholder="01xxxxxxxxx"
                      type="tel"
                      description="Please enter your phone number"
                    />
                  )}
                </form.AppField>
                <form.AppField name="password">
                  {(field) => (
                    <field.TsTextField
                      label="Password"
                      placeholder="Enter your password"
                      type="password"
                      addOn={
                        <InputGroupAddon align={'inline-end'}>
                          <Eye />
                        </InputGroupAddon>
                      }
                      description="Please enter your phone number"
                    />
                  )}
                </form.AppField>
              </div>

              <div className="flex flex-col gap-3">
                <form.AppForm>
                  <form.TsSubscribeButton
                    label="Sign Up"
                    className="w-full rounded-full"
                  />
                </form.AppForm>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className=" text-center text-sm">
        Already have an account?{' '}
        <Link
          to="/auth"
          search={{ type: 'login' }}
          replace
          className="underline underline-offset-4"
        >
          Log In
        </Link>
      </div>
    </div>
  )
}
