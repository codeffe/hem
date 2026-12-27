// HEM TodoMVC — compiled by poc/compiler/compile.mjs (JSX -> h + thunks).
// Components run once; every dynamic text/attr/class is a fine-grained binding.
import {
  initDOM, mount, For, Show, signal, computed, effect, batch,
} from './hem_dom.js';

let ready = null;
function ensureDOM() {
  if (!ready) ready = initDOM('./hem.wasm');
  return ready;
}

function TodoItem({ todo, editing, onToggle, onDestroy, onStartEdit, rowRef }) {
  return (
    <li ref={rowRef} class={editing() ? 'editing' : todo.done() ? 'completed' : ''}>
      <div class="view">
        <input class="toggle" type="checkbox" checked={todo.done()} onChange={onToggle} />
        <label onDblClick={onStartEdit}>{todo.text()}</label>
        <button class="destroy" onClick={onDestroy}></button>
      </div>
    </li>
  );
}

export function TodoApp({ initial = [] }) {
  const items = initial.map((t, i) => ({
    id: t.id !== undefined ? t.id : i + 1,
    text: signal(t.text || ''),
    done: signal(!!t.done),
  }));
  let nextId = items.reduce((m, t) => Math.max(m, t.id), 0) + 1;
  const todos = signal(items);
  const filter = signal('all');
  const newText = signal('');
  const editingId = signal(null);
  let editOriginal = '';
  const rowEls = new Map();
  let editingTodo = null;

  // One shared edit input (only one row can be edited at a time). Appended into
  // the editing row's <li>; removes 1 Show effect + fragment + comment per row.
  const editInput = document.createElement('input');
  editInput.className = 'edit';
  editInput.addEventListener('input', (e) => {
    if (editingTodo) editingTodo.text.set(e.target.value);
  });
  editInput.addEventListener('keydown', (e) => {
    if (!editingTodo) return;
    if (e.key === 'Enter') commitEdit(editingTodo);
    else if (e.key === 'Escape') cancelEdit(editingTodo);
  });
  editInput.addEventListener('blur', () => {
    if (editingTodo) commitEdit(editingTodo);
  });

  effect(() => {
    const id = editingId();
    if (editInput.parentNode) editInput.parentNode.removeChild(editInput);
    if (id == null) {
      editingTodo = null;
      return;
    }
    const t = todos.peek().find((x) => x.id === id) || null;
    editingTodo = t;
    const li = rowEls.get(id);
    if (!t || !li) return;
    editInput.value = t.text();
    li.appendChild(editInput);
    queueMicrotask(() => {
      if (editInput.isConnected) {
        editInput.focus();
        if (editInput.select) editInput.select();
      }
    });
  });

  const visible = computed(() => {
    const f = filter();
    const list = todos();
    if (f === 'active') return list.filter((t) => !t.done());
    if (f === 'completed') return list.filter((t) => t.done());
    return list;
  });
  const activeCount = computed(() => {
    let n = 0;
    for (const t of todos()) if (!t.done()) n++;
    return n;
  });
  const completedCount = computed(() => todos().length - activeCount());
  const allDone = computed(() => todos().length > 0 && todos().every((t) => t.done()));
  const itemsLabel = computed(() => (activeCount() === 1 ? 'item left' : 'items left'));

  function addTodo() {
    const text = newText().trim();
    if (!text) return;
    const item = { id: nextId++, text: signal(text), done: signal(false) };
    batch(() => {
      todos.set([...todos(), item]);
      newText.set('');
    });
  }
  function toggleAll() {
    const target = !allDone();
    batch(() => { for (const t of todos()) t.done.set(target); });
  }
  function destroy(todo) {
    todos.set(todos().filter((t) => t.id !== todo.id));
    rowEls.delete(todo.id);
    if (editingId() === todo.id) editingId.set(null);
  }
  function startEdit(todo) {
    editOriginal = todo.text();
    editingId.set(todo.id);
  }
  function commitEdit(todo) {
    if (editingId() === todo.id) editingId.set(null);
  }
  function cancelEdit(todo) {
    if (editingId() === todo.id) {
      todo.text.set(editOriginal);
      editingId.set(null);
    }
  }

  return (
    <section class="todoapp">
      <header class="header">
        <h1>todos</h1>
        <input
          class="new-todo"
          placeholder="What needs to be done?"
          value={newText()}
          onInput={(e) => newText.set(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') addTodo(); }}
        />
      </header>
      <Show when={todos().length > 0}>
        <section class="main">
          <input class="toggle-all" type="checkbox" checked={allDone()} onChange={toggleAll} />
          <ul class="todo-list">
            <For each={visible()}>
              {(todo) => (
                <TodoItem
                  todo={todo}
                  editing={() => editingId() === todo.id}
                  onToggle={() => todo.done.set(!todo.done())}
                  onDestroy={() => destroy(todo)}
                  onStartEdit={() => startEdit(todo)}
                  rowRef={(el) => { rowEls.set(todo.id, el); }}
                />
              )}
            </For>
          </ul>
        </section>
        <footer class="footer">
          <span class="todo-count">
            <strong>{activeCount()}</strong>
            {' '}
            {itemsLabel()}
          </span>
          <ul class="filters">
            <li><a class={filter() === 'all' ? 'selected' : ''} onClick={() => filter.set('all')}>All</a></li>
            <li><a class={filter() === 'active' ? 'selected' : ''} onClick={() => filter.set('active')}>Active</a></li>
            <li><a class={filter() === 'completed' ? 'selected' : ''} onClick={() => filter.set('completed')}>Completed</a></li>
          </ul>
          <Show when={completedCount() > 0}>
            <button class="clear-completed" onClick={() => todos.set(todos().filter((t) => !t.done()))}>Clear completed</button>
          </Show>
        </footer>
      </Show>
    </section>
  );
}

export async function mountTodoApp(root, { initial = [] } = {}) {
  await ensureDOM();
  return mount(root, () => <TodoApp initial={initial} />);
}
