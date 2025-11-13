import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'


type Props = {}

export default function UserButton({ }: Props) {
  return (
    <Avatar className="size-8 md:size-10 bg-accent">
      <AvatarImage src="https://img.icons8.com/?size=100&id=ZrksPzH5Aadq&format=png&color=000000" alt='@user' />
      <AvatarFallback>CN</AvatarFallback>

    </Avatar>
  )
}