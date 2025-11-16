import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_pages/product/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const {id} = Route.useParams()
  return <div>Hello "/product/ {id}"!</div>
}
