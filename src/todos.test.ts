import { describe, expect, it } from 'vitest'
import { createTodo, filterTodos, remaining, type Todo } from './todos'

describe('todos model', () => {
  it('creates a trimmed, active todo with an id', () => {
    const todo = createTodo('  write docs  ')
    expect(todo.title).toBe('write docs')
    expect(todo.done).toBe(false)
    expect(todo.id).toBeTruthy()
  })

  it('filters by status', () => {
    const todos: Todo[] = [
      { id: '1', title: 'a', done: false, createdAt: 1 },
      { id: '2', title: 'b', done: true, createdAt: 2 },
    ]
    expect(filterTodos(todos, 'all')).toHaveLength(2)
    expect(filterTodos(todos, 'active')).toEqual([todos[0]])
    expect(filterTodos(todos, 'completed')).toEqual([todos[1]])
  })

  it('counts remaining active todos', () => {
    const todos: Todo[] = [
      { id: '1', title: 'a', done: false, createdAt: 1 },
      { id: '2', title: 'b', done: true, createdAt: 2 },
      { id: '3', title: 'c', done: false, createdAt: 3 },
    ]
    expect(remaining(todos)).toBe(2)
  })
})
