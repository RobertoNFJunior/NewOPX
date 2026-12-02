export function init({ data, escapeHtml: esc, number }) {
  document.querySelector('#closed-count').textContent = `${data.closed.length} ordens concluídas`;
  const body = document.querySelector('#closed-table');
  body.innerHTML = data.closed.map(item => `
    <tr>
    <td>${esc(item.id)}</td>
    <td>${esc(item.product)}</td>
    <td>${number(item.qty)}</td>
    <td>${esc(item.op)}</td>
    <td>${number(item.volume)} L</td>
    <td>${number(item.produced)}</td>
    <td>${esc(item.line)}</td>
    <td>${esc(item.end)}</td>
    <td>
    <button class="btn small" data-action="restore-order" data-id="${esc(item.id)}">Restaurar</button>
    </td>
    </tr>`).join('');
  if (!data.closed.length) body.innerHTML = `<tr>
    <td colspan="9" class="empty-cell">Nenhuma ordem encerrada.</td>
    </tr>`;
}
