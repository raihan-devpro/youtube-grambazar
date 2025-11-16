import Login from '@/module/auth/components/log-in'
import SignUp from '@/module/auth/components/sign-up'
import { createFileRoute } from '@tanstack/react-router'
import z from 'zod'

const searchSchema = z.object({
  type: z.enum(['login', 'signup']).optional(),
})
export const Route = createFileRoute('/_pages/auth/')({
  validateSearch: searchSchema,
  component: RouteComponent,
})

function RouteComponent() {
  const search = Route.useSearch()
  return (
    <div className="flex  w-full bg-background justify-center items-center h-[calc(100vh-64px)]  no-scrollbar overflow-auto   px-6 md:px-10">
      <div className="w-full max-w-sm py-6 lg:py-10 pb-32 ">
        {search.type === 'signup' ? <SignUp /> : <Login />}
      </div>
    </div>
  )
}
