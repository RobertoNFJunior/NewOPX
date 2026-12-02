export function init({ data, save, toast, escapeHtml: esc, number }) {
  data.tanks ||= [];

  const body = document.querySelector('#tank-table');
  const tagClass = status => {
    if (status === 'Manutenção') return 'red';
    if (status === 'Em CIP' || status === 'Em uso') return 'amber';
    return '';
  };

  const draw = () => {
    document.querySelector('#tank-count').textContent = `${data.tanks.length} tanques cadastrados`;
    body.innerHTML = data.tanks.map((item, index) => `
      <tr>
        <td class="strong">${esc(item.name)}</td>
        <td>${item.capacity ? `${number(item.capacity)} L` : '—'}</td>
        <td><span class="tag ${tagClass(item.status)}">${esc(item.status || 'Disponível')}</span></td>
        <td>${esc(item.note || '—')}</td>
        <td>
          <button class="btn small danger" data-action="delete-tank" data-id="${index}">Excluir</button>
        </td>
      </tr>`).join('');
    if (!data.tanks.length) body.innerHTML = `<tr>
      <td colspan="5" class="empty-cell">Nenhum tanque cadastrado.</td>
    </tr>`;
  };

  document.querySelector('#tank-form').addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const name = values.name.trim();
    if (!name) return toast('Informe o nome do tanque.');
    if (data.tanks.some(item => item.name.toLowerCase() === name.toLowerCase())) {
      return toast('Já existe um tanque com este nome.');
    }
    data.tanks.push({
      name,
      capacity: Number(values.capacity || 0),
      status: values.status || 'Disponível',
      note: values.note.trim(),
    });
    save();
    event.currentTarget.reset();
    draw();
    toast('Tanque cadastrado.');
  });

  draw();
}
