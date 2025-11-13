
import NavMenuButton from './nav-menu-button'

import SearchCommand from './search-command'
import UserButton from './user-button'

type Props = {}

export default function Header({ }: Props) {
  return (
    <div>
      <header className="max-w-[1480px] mx-auto  w-full border-b-0  bg-background min-w-0  h-16 md:border-b px-4 md:px-6 ">
        <div className="flex  h-full min-w-0  w-full items-center justify-between gap-4">
          <div>
            <NavMenuButton />
          </div>
          <div className="w-full flex flex-1 items-center justify-center  mx-auto ">
            <SearchCommand />
          </div>
          <div className="flex  items-center justify-end gap-2">
            <UserButton />
          </div>

        </div>

      </header>
    </div>
  )
}