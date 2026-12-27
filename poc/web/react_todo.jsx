// React 19 TodoMVC baseline — same DOM shape/classes as HEM TodoMVC.
// Idiomatic React with memoized rows and stable callbacks (best-case updates).
import { memo, useCallback, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

const TodoRow = memo(function TodoRow({
  todo, editing, onToggle, onDestroy, onStartEdit, onUpdateText, onCommit, onCancel, onEditKey,
}) {
  const editRef = useRef(null);
  return (
    <li className={editing ? 'editing' : todo.done ? 'completed' : ''}>
      {!editing && (
        <div className="view">
          <input className="toggle" type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
          <label onDoubleClick={() => onStartEdit(todo)}>{todo.text}</label>
          <button className="destroy" onClick={() => onDestroy(todo.id)}></button>
        </div>
      )}
      {editing && (
        <input
          ref={editRef}
          className="edit"
          value={todo.text}
          autoFocus
          onFocus={(e) => e.target.select && e.target.select()}
          onChange={(e) => onUpdateText(todo.id, e.target.value)}
          onBlur={() => onCommit(todo.id)}
          onKeyDown={(e) => onEditKey(e, todo.id)}
        />
      )}
    </li>
  );
});

function TodoApp({ initial = [] }) {
  const items = initial.map((t, i) => ({
    id: t.id !== undefined ? t.id : i + 1,
    text: t.text || '',
    done: !!t.done,
  }));
  const nextId = useRef(items.reduce((m, t) => Math.max(m, t.id), 0) + 1);
  const [todos, setTodos] = useState(items);
  const [filter, setFilter] = useState('all');
  const [newText, setNewText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const editOriginal = useRef('');

  const visible = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.done);
    if (filter === 'completed') return todos.filter((t) => t.done);
    return todos;
  }, [todos, filter]);
  const activeCount = useMemo(() => todos.reduce((n, t) => n + (t.done ? 0 : 1), 0), [todos]);
  const completedCount = todos.length - activeCount;
  const allDone = todos.length > 0 && todos.every((t) => t.done);
  const itemsLabel = activeCount === 1 ? 'item left' : 'items left';

  const addTodo = () => {
    const text = newText.trim();
    if (!text) return;
    const item = { id: nextId.current++, text, done: false };
    setTodos((ts) => [...ts, item]);
    setNewText('');
  };
  const toggleAll = () => {
    const target = !allDone;
    setTodos((ts) => ts.map((t) => ({ ...t, done: target })));
  };
  const toggleTodo = useCallback((id) => {
    setTodos((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }, []);
  const destroyTodo = useCallback((id) => {
    setTodos((ts) => ts.filter((t) => t.id !== id));
    setEditingId((cur) => (cur === id ? null : cur));
  }, []);
  const startEdit = useCallback((todo) => {
    editOriginal.current = todo.text;
    setEditingId(todo.id);
  }, []);
  const updateText = useCallback((id, text) => {
    setTodos((ts) => ts.map((t) => (t.id === id ? { ...t, text } : t)));
  }, []);
  const commitEdit = useCallback((id) => {
    setEditingId((cur) => (cur === id ? null : cur));
  }, []);
  const cancelEdit = useCallback((id) => {
    setTodos((ts) => ts.map((t) => (t.id === id ? { ...t, text: editOriginal.current } : t)));
    setEditingId((cur) => (cur === id ? null : cur));
  }, []);
  const onEditKey = useCallback((e, id) => {
    if (e.key === 'Enter') commitEdit(id);
    else if (e.key === 'Escape') cancelEdit(id);
  }, [commitEdit, cancelEdit]);

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <input
          className="new-todo"
          placeholder="What needs to be done?"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') addTodo(); }}
        />
      </header>
      {todos.length > 0 && (
        <>
          <section className="main">
            <input className="toggle-all" type="checkbox" checked={allDone} onChange={toggleAll} />
            <ul className="todo-list">
              {visible.map((todo) => (
                <TodoRow
                  key={todo.id}
                  todo={todo}
                  editing={editingId === todo.id}
                  onToggle={toggleTodo}
                  onDestroy={destroyTodo}
                  onStartEdit={startEdit}
                  onUpdateText={updateText}
                  onCommit={commitEdit}
                  onCancel={cancelEdit}
                  onEditKey={onEditKey}
                />
              ))}
            </ul>
          </section>
          <footer className="footer">
            <span className="todo-count">
              <strong>{activeCount}</strong>
              {' '}
              {itemsLabel}
            </span>
            <ul className="filters">
              <li><a className={filter === 'all' ? 'selected' : ''} onClick={() => setFilter('all')}>All</a></li>
              <li><a className={filter === 'active' ? 'selected' : ''} onClick={() => setFilter('active')}>Active</a></li>
              <li><a className={filter === 'completed' ? 'selected' : ''} onClick={() => setFilter('completed')}>Completed</a></li>
            </ul>
            {completedCount > 0 && (
              <button className="clear-completed" onClick={() => setTodos((ts) => ts.filter((t) => !t.done))}>
                Clear completed
              </button>
            )}
          </footer>
        </>
      )}
    </section>
  );
}

export function mountTodoApp(rootEl, { initial = [] } = {}) {
  const root = createRoot(rootEl);
  flushSync(() => root.render(<TodoApp initial={initial} />));
  return {
    root: rootEl,
    unmount() {
      root.unmount();
    },
  };
}

window.TodoReact = { mountTodoApp };
