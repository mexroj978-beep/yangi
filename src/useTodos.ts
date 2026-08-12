import { useCallback, useEffect, useState } from 'react'
import { createTodo, type Todo } from './todos'

const STORAGE_KEY = 'yangi.todos.v1'

function load(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Todo[]
  } catch {
    return []
  }
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => load())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch {
      // Persistence is best-effort; ignore quota/availability errors.
    }
  }, [todos])

  const add = useCallback((title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setTodos((prev) => [createTodo(trimmed), ...prev])
  }, [])

  const toggle = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }, [])

  const remove = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.done))
  }, [])

  return { todos, add, toggle, remove, clearCompleted }
}
