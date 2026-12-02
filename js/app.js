const storeKey = 'opx-data-v2';
const emptyData = { orders: [], closed: [], flavors: [], cips: [], checklists: {} };
let data;

try {
  data = { ...emptyData, ...JSON.parse(localStorage.getItem(storeKey) || '{}') };
  data.checklists ||= {};
} catch {
  data = structuredClone(emptyData);
}

const pages = {
  '/': ['programming', 'Programação'],
  '/generate': ['generate', 'Gerar programação'],
  '/queue': ['queue', 'Ordens em aberto'],
  '/checklist': ['checklist', 'Checklist de produção'],
  '/change-checklist': ['change-checklist', 'Alterar checklist'],
  '/closed': ['closed', 'Ordens encerradas'],
  '/register-flavor': ['register-flavor', 'Registrar produto'],
  '/view-flavors': ['view-flavors', 'Visualizar receita'],
  '/weekly-cip': ['weekly-cip', 'Primeiro CIP da semana'],
  '/manage-cip': ['manage-cip', 'Gerenciar CIP'],
};

const menu = [
  ['/', '◫', 'Programação'],
  ['/generate', '＋', 'Gerar programação'],
  ['/queue', '▤', 'Ordens em aberto'],
  ['/closed', '✓', 'Ordens encerradas'],
  ['/weekly-cip', '◷', 'Primeiro CIP da semana'],
  ['/register-flavor', '◇', 'Registrar produto'],
  ['/view-flavors', '⌕', 'Visualizar receita'],
  ['/checklist', '☑', 'Checklist de produção'],
  ['/change-checklist', '☷', 'Alterar checklist'],
  ['/manage-cip', '⚙', 'Gerenciar CIP'],
];

export function save() {
  localStorage.setItem(storeKey, JSON.stringify(data));
}

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

export function number(value = 0) {
  return Number(value || 0).toLocaleString('pt-BR');
}

export function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('show');
  setTimeout(() => element.classList.remove('show'), 2600);
}

function currentRoute() {
  const [path, orderId] = decodeURIComponent(location.hash.slice(1) || '/').split('/').filter(Boolean);
  if (path === 'checklist') return ['/checklist', orderId];
  if (path === 'change-checklist') return ['/change-checklist', orderId];
  return [`/${path || ''}`, null];
}

function renderMenu(path) {
  document.querySelector('#navigation').innerHTML = menu.map(([url, icon, label]) => `
    <a class="nav-item ${path === url ? 'active' : ''}" href="#${url}">
      <span class="ico">${icon}</span>
    <span class="label">${label}</span>
    </a>`).join('');
  const title = pages[path]?.[1] || 'Programação';
  document.querySelector('#crumb').innerHTML = `Operações <span>/</span> ${title}`;
}

async function render() {
  const [path, orderId] = currentRoute();
  const [page, title] = pages[path] || pages['/'];
  renderMenu(path);
  const response = await fetch(`pages/${page}.html`);
  document.querySelector('#app').innerHTML = await response.text();
  const stylesheet = document.querySelector('#page-styles');
  stylesheet.href = `css/pages/${page}.css`;
  const module = await import(`./pages/${page}.js`);
  module.init({ data, save, toast, escapeHtml, number, orderId });
  document.querySelector('#crumb').innerHTML = `Operações <span>/</span> ${title}`;
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action, id } = button.dataset;
  const order = data.orders.find(item => item.id === id);

  if (action === 'print') window.print();
  if (action === 'delete-order') {
    data.orders = data.orders.filter(item => item.id !== id);
    save(); render(); toast('Ordem removida da fila.');
  }
  if (action === 'edit-checklist') location.hash = `/change-checklist/${encodeURIComponent(id)}`;
  if (action === 'open-checklist') location.hash = `/checklist/${encodeURIComponent(id)}`;
  if (action === 'close-order' && order) {
    data.closed.unshift({
      id: order.id, product: order.product, qty: order.qty, op: '—',
      volume: Math.round(order.qty / 2), produced: order.produced || order.qty,
      line: order.line, end: new Date().toLocaleString('pt-BR'),
    });
    data.orders = data.orders.filter(item => item.id !== id);
    save(); render(); toast('Ordem encerrada e arquivada.');
  }
  if (action === 'restore-order') {
    const item = data.closed.find(entry => entry.id === id);
    if (!item) return;
    data.orders.push({
      id: item.id, product: item.product, code: '—', line: item.line,
      tank: '—', qty: item.qty, produced: item.produced, start: '08:00',
      date: new Date().toLocaleDateString('pt-BR'), status: 'Aguardando', note: '',
    });
    data.closed = data.closed.filter(entry => entry.id !== id);
    save(); render(); toast('Ordem restaurada para a fila.');
  }
  if (action === 'delete-flavor') {
    data.flavors = data.flavors.filter(item => item.code !== id);
    save(); render(); toast('Receita removida.');
  }
  if (action === 'clear-closed') {
    data.closed = []; save(); render(); toast('Histórico limpo.');
  }
  if (action === 'export') {
    const rows = [
      ['Código', 'Sabor', 'Programado', 'OP', 'Volume final', 'Produzido', 'Linha', 'Fim'],
      ...data.closed.map(item => [item.id, item.product, item.qty, item.op, item.volume, item.produced, item.line, item.end]),
    ];
    const csv = rows.map(row => row.join(';')).join('\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
    link.download = 'ordens-encerradas.csv'; link.click(); URL.revokeObjectURL(link.href);
  }
  if (action === 'register-cip') {
    const pending = data.cips.find(item => item.status === 'Pendente');
    if (!pending) return toast('Todos os equipamentos já têm CIP registrado.');
    pending.status = 'Concluído';
    pending.date = new Date().toLocaleDateString('pt-BR');
    pending.time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    save(); render(); toast('CIP registrado.');
  }
  if (action === 'reset-cip') {
    data.cips[Number(id)].status = 'Pendente'; save(); render(); toast('Registro de CIP resetado.');
  }
  if (action === 'reset-cips') {
    data.cips.forEach(item => { item.status = 'Pendente'; });
    save(); render(); toast('Todos os registros foram resetados.');
  }
  if (action === 'delete-cip') {
    data.cips.splice(Number(id), 1); save(); render(); toast('Equipamento removido.');
  }
});

window.addEventListener('hashchange', render);
document.querySelector('#clock').textContent = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
render();
