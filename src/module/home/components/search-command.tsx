import { Button } from '@/components/ui/button'
import { SearchIcon } from 'lucide-react'
import React from 'react'

type Props = {}

export default function SearchCommand({ }: Props) {
  return (
    <Button
      variant={'input'}
      className="w-full mx-auto max-w-md justify-start text-muted-foreground"
    >
      <SearchIcon className="mr-2 h-4 w-4" />
      Search...
      <kbd className="pointer-events-none ml-auto hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
        <span className="text-xs">⌘</span>K
      </kbd>
    </Button>
  )
}