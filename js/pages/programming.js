export function init({ data, escapeHtml: esc, number }) {
  document.querySelector('#metric-cip').textContent = `${data.cips.filter(item => item.status === 'Concluído').length} / ${data.cips.length}`;
  document.querySelector('#metric-orders').textContent = data.orders.length;
  document.querySelector('#metric-quantity').textContent = number(data.orders.reduce((sum, item) => sum + Number(item.qty), 0));
  const body = document.querySelector('#orders-table');
  body.innerHTML = data.orders.map(item => `
    <tr>
    <td>${esc(item.start)}</td>
    <td>
    <b>${esc(item.product)}</b>
    <div class="muted">${esc(item.code)}</div>
    </td>
    <td>${number(item.qty)}</td>
    <td>${number(item.produced)}</td>
    <td>${number(item.qty - item.produced)}</td>
    <td>${Math.round(item.produced / item.qty * 100 || 0)}%</td>
    <td>${esc(item.note || '—')}</td>
    <td>
    <button class="icon-btn" data-action="open-checklist" data-id="${esc(item.id)}">☑</button>
    </td>
    </tr>`).join('');
  if (!data.orders.length) body.innerHTML = '<tr>
    <td colspan="8" class="empty-cell">Nenhuma ordem programada.</td>
    </tr>';
}
