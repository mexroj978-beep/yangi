import { useMemo, useState, type FormEvent } from 'react'
import './App.css'
import { filterTodos, remaining, type Filter } from './todos'
import { useTodos } from './useTodos'

const FILTERS: Filter[] = ['all', 'active', 'completed']

function App() {
  const { todos, add, toggle, remove, clearCompleted } = useTodos()
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(() => filterTodos(todos, filter), [todos, filter])
  const left = remaining(todos)
  const completedCount = todos.length - left

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    add(draft)
    setDraft('')
  }

  return (
    <main className="app">
      <section className="card">
        <header className="header">
          <div className="brand">
            <img className="logo" src="/vite.svg" alt="" width={28} height={28} />
            <div>
              <h1>Yangi</h1>
              <p className="tagline">A clean, modern task tracker</p>
            </div>
          </div>
          <span className="counter" aria-live="polite">
            {left} {left === 1 ? 'task' : 'tasks'} left
          </span>
        </header>

        <form className="composer" onSubmit={handleSubmit}>
          <input
            className="input"
            aria-label="New task"
            placeholder="What needs to be done?"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoFocus
          />
          <button className="add" type="submit" disabled={!draft.trim()}>
            Add
          </button>
        </form>

        <div className="filters" role="tablist" aria-label="Filter tasks">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={`chip ${filter === f ? 'chip-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <ul className="list">
          {visible.length === 0 ? (
            <li className="empty">
              {todos.length === 0
                ? 'No tasks yet — add your first one above.'
                : 'Nothing here for this filter.'}
            </li>
          ) : (
            visible.map((todo) => (
              <li key={todo.id} className={`item ${todo.done ? 'item-done' : ''}`}>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggle(todo.id)}
                    aria-label={`Mark "${todo.title}" as ${todo.done ? 'active' : 'done'}`}
                  />
                  <span className="checkmark" aria-hidden />
                  <span className="title">{todo.title}</span>
                </label>
                <button
                  className="delete"
                  onClick={() => remove(todo.id)}
                  aria-label={`Delete "${todo.title}"`}
                >
                  ×
                </button>
              </li>
            ))
          )}
        </ul>

        <footer className="footer">
          <span>
            {completedCount} completed · {todos.length} total
          </span>
          <button
            className="clear"
            onClick={clearCompleted}
            disabled={completedCount === 0}
          >
            Clear completed
          </button>
        </footer>
      </section>
    </main>
  )
}

export default App
