import { Link, useLocation } from '@tanstack/react-router'
import { HomeIcon, ShoppingBasket, ShoppingCart, SquareUserRound } from 'lucide-react'

import { BiCategoryAlt } from "react-icons/bi";
type Props = {}


const BottomNavItems = [
  {
    href: '/',
    Icon: HomeIcon,
    ActiveIcon: HomeIcon,
    count: undefined,
    hidden: true,

  },
  {
    href: '/shop',
    Icon: ShoppingBasket,
    ActiveIcon: ShoppingBasket,
    count: undefined,
    hidden: false,

  },
  {
    href: '/category',
    Icon: BiCategoryAlt,
    ActiveIcon: BiCategoryAlt,
    count: undefined,
    hidden: false,

  },
  {
    href: '/cart',
    Icon: ShoppingCart,
    ActiveIcon: ShoppingCart,
    count: undefined,
    hidden: false,

  },
  {
    href: '/account',
    Icon: SquareUserRound,
    ActiveIcon: SquareUserRound,
    count: undefined,
    hidden: true,

  },
]

export default function BottomNav({ }: Props) {

  const {pathname}= useLocation()

  return (
    <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-[95%] min-h-12 max-w-md px-2 pt-4 pb-2 rounded-2xl
      bg-primary/10 backdrop-blur-md  transition-transform duration-300">
      <div className='flex flex-row justify-around items-center bg-transparent w-full'>

        {
          BottomNavItems.map((item, index) => {
            return (
              <Link
               to={item.href}
                key={index}
                className='flex flex-col cursor-pointer items-center relative group'
              >
                <item.Icon  className='size-6'/>
                {pathname === item.href && <span className="absolute -bottom-1  w-6 h-1 rounded-full bg-primary"></span>}
              </Link>
            )
          })
        }

      </div>
    </div>
  )
}