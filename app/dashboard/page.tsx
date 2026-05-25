import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import TodoForm from '@/components/TodoForm'
import TodoList from '@/components/TodoList'
import { UserButton } from '@clerk/nextjs'

export default async function DashboardPage() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect('/')
  }

  return (
    <main className="min-h-screen bg-gray-300">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Todos</h1>
          <UserButton />
        </div>
        
        <div className="bg-gray-700 rounded-lg shadow-md p-6 mb-8">
          <TodoForm />
        </div>
        
        <TodoList />
      </div>
    </main>
  )
}