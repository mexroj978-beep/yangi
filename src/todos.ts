export interface Todo {
  id: string
  title: string
  done: boolean
  createdAt: number
}

export type Filter = 'all' | 'active' | 'completed'

export function createTodo(title: string): Todo {
  return {
    id:
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2),
    title: title.trim(),
    done: false,
    createdAt: Date.now(),
  }
}

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
  switch (filter) {
    case 'active':
      return todos.filter((t) => !t.done)
    case 'completed':
      return todos.filter((t) => t.done)
    case 'all':
    default:
      return todos
  }
}

export function remaining(todos: Todo[]): number {
  return todos.filter((t) => !t.done).length
}
