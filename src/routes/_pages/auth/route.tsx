import { LOGO_TEXT } from '@/lib/constant'
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_pages/auth')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="">
      <div className="py-4 m-auto md:border-b ">
        <Link to="/" className="flex items-center">
          <img
            src={LOGO_TEXT}
            width={100}
            height={50}
            alt=""
            className="mx-auto w-auto h-9 cursor-pointer"
          />
        </Link>
      </div>

      <Outlet />
    </div>
  )
}
