import { getTodos } from '@/lib/actions/todo-actions'
import TodoItem from './TodoItem'

export default async function TodoList() {
  const todos = await getTodos()

  if (todos.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
        No todos yet. Add one above!
      </div>
    )
  }

  return (
    <div className="bg-gray-700 rounded-lg shadow-md overflow-hidden">
      <div className="divide-y divide-gray-200">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  )
}