import React from 'react'
import { Image } from "@unpic/react"
import { LOGO_TEXT } from '@/lib/constant'
type Props = {}

export default function NavMenuButton({ }: Props) {
  return (
    <div className='flex items-center'>

      <Image src={LOGO_TEXT} alt="menu" width={0} height={0} sizes='100%' className='h-9 w-auto hidden md:block' />

    </div>
  )
}