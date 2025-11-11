import BottomNav from '@/module/home/components/bottomnav'
import Header from '@/module/home/components/header'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_home')({
  component: RouteComponent,
})

function RouteComponent() {
  return < >
    <Header />

    <Outlet />
    <BottomNav />
  </>
}
