export function init({ data, save, toast, escapeHtml: esc }) {
  data.lines ||= [];
  const body = document.querySelector('#line-table');
  const tagClass = status => {
    if (status === 'Manutenção') return 'red';
    if (status === 'Inativa') return 'gray';
    return '';
  };

  const draw = () => {
    document.querySelector('#line-count').textContent = `${data.lines.length} linhas cadastradas`;
    body.innerHTML = data.lines.map((item, index) => `
      <tr>
        <td class="strong">${esc(item.name)}</td>
        <td>${esc(item.type || '—')}</td>
        <td><span class="tag ${tagClass(item.status)}">${esc(item.status || 'Ativa')}</span></td>
        <td>${esc(item.note || '—')}</td>
        <td>
          <button class="btn small danger" data-action="delete-line" data-id="${index}">Excluir</button>
        </td>
      </tr>`).join('');
    if (!data.lines.length) body.innerHTML = `<tr>
      <td colspan="5" class="empty-cell">Nenhuma linha cadastrada.</td>
    </tr>`;
  };

  document.querySelector('#line-form').addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const name = values.name.trim();
    if (!name) return toast('Informe o nome da linha.');
    if (data.lines.some(item => item.name.toLowerCase() === name.toLowerCase())) {
      return toast('Já existe uma linha com este nome.');
    }
    data.lines.push({
      name,
      type: values.type.trim(),
      status: values.status || 'Ativa',
      note: values.note.trim(),
    });
    save();
    event.currentTarget.reset();
    draw();
    toast('Linha cadastrada.');
  });

  draw();
}
