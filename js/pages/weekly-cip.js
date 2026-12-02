export function init({ data, escapeHtml: esc }) {
  document.querySelector('#cip-count').textContent = `${data.cips.filter(item => item.status === 'Concluído').length} de ${data.cips.length} equipamentos concluídos`;
  const body = document.querySelector('#cip-table');
  body.innerHTML = data.cips.map((item, index) => `
    <tr>
    <td>${esc(item.name)}</td>
    <td>${esc(item.date)}</td>
    <td>${esc(item.time)}</td>
    <td>
    <span class="tag ${item.status === 'Pendente' ? 'amber' : ''}">${esc(item.status)}</span>
    </td>
    <td>
    <button class="btn small" data-action="reset-cip" data-id="${index}">Resetar</button>
    <button class="icon-btn" data-action="delete-cip" data-id="${index}">×</button>
    </td>
    </tr>`).join('');
  if (!data.cips.length) body.innerHTML = `<tr>
    <td colspan="5" class="empty-cell">Nenhum equipamento cadastrado.</td>
    </tr>`;
}
