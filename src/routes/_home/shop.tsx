import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_home/shop')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_home/shop"!</div>
}
