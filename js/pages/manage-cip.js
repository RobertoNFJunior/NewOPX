export function init({ data, save, toast, escapeHtml: esc }) {
  const body = document.querySelector('#manage-cip-table');
  const draw = () => {
    document.querySelector('#manage-cip-count').textContent = `${data.cips.length} equipamentos`;
    body.innerHTML = data.cips.map((item, index) => `
      <tr>
    <td>${esc(item.name)}</td>
    <td>${esc(item.status)}</td>
    <td>
    <button class="btn small danger" data-action="delete-cip" data-id="${index}">Deletar</button>
    </td>
    </tr>`).join('');
    if (!data.cips.length) body.innerHTML = '<tr>
    <td colspan="3" class="empty-cell">Nenhum equipamento cadastrado.</td>
    </tr>';
  };
  document.querySelector('#cip-form').addEventListener('submit', event => {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get('name').trim();
    if (data.cips.some(item => item.name.toLowerCase() === name.toLowerCase())) return toast('Equipamento já cadastrado.');
    data.cips.push({ name, date: '—', time: '—', status: 'Pendente' });
    save(); event.currentTarget.reset(); draw(); toast('Equipamento cadastrado.');
  });
  draw();
}
