export function init({ data, escapeHtml: esc, number }) {
  document.querySelector('#queue-count').textContent = `${data.orders.length} ordens na fila`;
  const body = document.querySelector('#queue-table');
  body.innerHTML = data.orders.map(item => `
    <tr>
    <td>
    <b>${esc(item.id)}</b>
    </td>
    <td>${esc(item.product)}<div class="muted">${esc(item.code)}</div>
    </td>
    <td>${esc(item.line)}</td>
    <td>${esc(item.tank)}</td>
    <td>${number(item.qty)} un.</td>
    <td>
    <span class="tag ${item.status === 'Aguardando' ? 'amber' : ''}">${esc(item.status)}</span>
    </td>
    <td class="row-actions">
    <button class="icon-btn" title="Checklist" data-action="open-checklist" data-id="${esc(item.id)}">☑</button>
    <button class="icon-btn" title="Editar checklist" data-action="edit-checklist" data-id="${esc(item.id)}">✎</button>
    <button class="icon-btn" title="Encerrar" data-action="close-order" data-id="${esc(item.id)}">✓</button>
    <button class="icon-btn" title="Excluir" data-action="delete-order" data-id="${esc(item.id)}">×</button>
    </td>
    </tr>`).join('');
  if (!data.orders.length) body.innerHTML = '<tr>
    <td colspan="7" class="empty-cell">Nenhuma ordem em aberto.</td>
    </tr>';
}
