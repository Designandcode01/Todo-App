'use server'

import { prisma } from '@/lib/prisma'
import { auth } from '@clerk/nextjs/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const TodoSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
})

export async function createTodo(formData: FormData) {
  const { userId } = await auth()
  
  if (!userId) {
    throw new Error('Unauthorized')
  }

  const title = formData.get('title') as string
  
  const validated = TodoSchema.parse({ title })

  await prisma.todo.create({
    data: {
      title: validated.title,
      userId,
    },
  })

  revalidatePath('/dashboard')
}

export async function getTodos() {
  const { userId } = await auth()
  
  if (!userId) {
    throw new Error('Unauthorized')
  }

  const todos = await prisma.todo.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  })

  return todos
}

export async function toggleTodo(id: string, completed: boolean) {
  const { userId } = await auth()
  
  if (!userId) {
    throw new Error('Unauthorized')
  }

  await prisma.todo.update({
    where: { id, userId },
    data: { completed: !completed },
  })

  revalidatePath('/dashboard')
}

export async function deleteTodo(id: string) {
  const { userId } = await auth()
  
  if (!userId) {
    throw new Error('Unauthorized')
  }

  await prisma.todo.delete({
    where: { id, userId },
  })

  revalidatePath('/dashboard')
}

export async function updateTodo(id: string, title: string) {
  const { userId } = await auth()
  
  if (!userId) {
    throw new Error('Unauthorized')
  }

  const validated = TodoSchema.parse({ title })

  await prisma.todo.update({
    where: { id, userId },
    data: { title: validated.title },
  })

  revalidatePath('/dashboard')
}