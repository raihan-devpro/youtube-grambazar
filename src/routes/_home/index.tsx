import { createFileRoute } from '@tanstack/react-router'


export const Route = createFileRoute('/_home/')({ component: App })

function App() {


  return (
    <div className='flex items-center h-screen w-full justify-center'>
      Hello world !!

    </div>
  )
}
