import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_pages/product/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/product/"!</div>
}
