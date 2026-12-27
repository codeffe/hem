(async () => {
  const initial=[
    {id:1,text:'alpha',done:false},
    {id:2,text:'beta',done:true},
    {id:3,text:'gamma',done:false},
  ];
  const wait = () => new Promise(r => setTimeout(r, 0));
  const setVal = (el, v) => {
    const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    s.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const snap = (r) => ({
    rows: Array.from(r.querySelectorAll('.todo-list li'), li => {
      const edit = li.querySelector('input.edit');
      const label = li.querySelector('label');
      const toggle = li.querySelector('.toggle');
      const isEditing = li.classList.contains('editing');
      return [
        li.className,
        isEditing ? 'EDIT:' + (edit ? edit.value : '') : (label ? label.textContent : ''),
        isEditing ? '' : (toggle ? toggle.checked : ''),
      ].join('|');
    }),
    count: r.querySelector('.todo-count') ? r.querySelector('.todo-count').textContent.replace(/\s+/g, ' ').trim() : '',
    filters: Array.from(r.querySelectorAll('.filters a'), a => a.className + '|' + a.textContent).join(','),
    clear: !!r.querySelector('.clear-completed'),
    toggleAll: r.querySelector('.toggle-all') ? r.querySelector('.toggle-all').checked : null,
    visibleMain: !!r.querySelector('.main'),
    visibleFooter: !!r.querySelector('.footer'),
  });
  const steps = [
    ['add delta', r => { const inp = r.querySelector('.new-todo'); setVal(inp, 'delta'); inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }],
    ['toggle first', r => { r.querySelector('.todo-list .toggle').click(); }],
    ['dblclick beta', r => { const li = r.querySelectorAll('.todo-list li')[1]; li.querySelector('label').dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true, view: window, detail: 2 })); }],
    ['edit beta', r => { const inp = r.querySelector('input.edit'); setVal(inp, 'beta edited'); inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }],
    ['dblclick alpha', r => { const li = r.querySelectorAll('.todo-list li')[0]; li.querySelector('label').dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true, view: window, detail: 2 })); }],
    ['cancel alpha edit', r => { const inp = r.querySelector('input.edit'); setVal(inp, 'TEMP'); inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }],
    ['filter active', r => { r.querySelectorAll('.filters a')[1].click(); }],
    ['filter completed', r => { r.querySelectorAll('.filters a')[2].click(); }],
    ['filter all', r => { r.querySelectorAll('.filters a')[0].click(); }],
    ['toggle all', r => { r.querySelector('.toggle-all').click(); }],
    ['clear completed', r => { r.querySelector('.clear-completed').click(); }],
    ['add from empty x', r => { const inp = r.querySelector('.new-todo'); setVal(inp, 'x'); inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }],
    ['add y', r => { const inp = r.querySelector('.new-todo'); setVal(inp, 'y'); inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }],
    ['delete x', r => { r.querySelector('.todo-list .destroy').click(); }],
    ['toggle y', r => { r.querySelector('.todo-list .toggle').click(); }],
  ];
  async function runApp(app) {
    const root = document.createElement('div');
    root.style.cssText = 'position:fixed;left:-30000px;top:0;width:700px;';
    document.body.appendChild(root);
    let handle;
    if (app === 'hem') handle = await window.TodoHem.mountTodoApp(root, { initial });
    else handle = window.TodoReact.mountTodoApp(root, { initial });
    await wait();
    const snaps = [snap(root)];
    for (const [, fn] of steps) {
      fn(root);
      await wait(); await wait();
      snaps.push(snap(root));
    }
    if (handle && handle.unmount) handle.unmount();
    if (root.parentNode) root.parentNode.removeChild(root);
    return snaps;
  }
  const hem = await runApp('hem');
  const react = await runApp('react');
  const diffs = [];
  for (let i = 0; i < steps.length + 1; i++) {
    const a = JSON.stringify(hem[i]), b = JSON.stringify(react[i]);
    if (a !== b) diffs.push((i === 0 ? 'initial' : steps[i - 1][0]) + '\n  hem:   ' + a + '\n  react: ' + b);
  }
  return diffs.length ? 'DIFFS ' + diffs.length + '\n' + diffs.join('\n') : 'ALL_PARITY_OK steps=' + steps.length + ' final=' + JSON.stringify(hem[hem.length - 1]);
})()
