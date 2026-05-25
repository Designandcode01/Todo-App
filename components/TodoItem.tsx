'use client'

import { toggleTodo, deleteTodo, updateTodo } from '@/lib/actions/todo-actions'
import { useState } from 'react'

interface Todo {
  id: string
  title: string
  completed: boolean
  createdAt: Date
}

export default function TodoItem({ todo }: { todo: Todo }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)

  async function handleToggle() {
    await toggleTodo(todo.id, todo.completed)
  }

  async function handleDelete() {
    if (confirm('Are you sure you want to delete this todo?')) {
      await deleteTodo(todo.id)
    }
  }

  async function handleUpdate() {
    if (editTitle.trim() && editTitle !== todo.title) {
      await updateTodo(todo.id, editTitle)
    }
    setIsEditing(false)
  }

  return (
    <div className="flex items-center gap-3 p-4 bg-gray-700 transition group">
      {/* hover: */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleUpdate}
          onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
          className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
          autoFocus
        />
      ) : (
        <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-100'}`}>
          {todo.title}
        </span>
      )}
      
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="text-gray-500 hover:text-blue-600 transition"
          >
            Edit
          </button>
        )}
        <button
          onClick={handleDelete}
          className="text-gray-500 hover:text-red-600 transition"
        >
          Delete
        </button>
      </div>
    </div>
  )
}