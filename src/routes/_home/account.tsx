import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_home/account')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_home/account"!</div>
}
