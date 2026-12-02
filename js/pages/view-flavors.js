export function init({ data, escapeHtml: esc }) {
  const body = document.querySelector('#view-flavor-table');
  const draw = () => {
    const query = document.querySelector('#flavor-search').value.toLowerCase();
    const matches = data.flavors.filter(item => `${item.code} ${item.name}`.toLowerCase().includes(query));
    body.innerHTML = matches.map(item => `
      <tr>
    <td>${esc(item.code)}</td>
    <td>${esc(item.name)}</td>
    <td>${esc(item.lu)}</td>
    <td>${item.volume} L</td>
      <td>${esc(item.brix)} °Bx</td>
    <td>${esc(item.tol)}</td>
    <td>
    <button class="btn small danger" data-action="delete-flavor" data-id="${esc(item.code)}">Excluir</button>
    </td>
    </tr>`).join('');
    if (!matches.length) body.innerHTML = `<tr>
    <td colspan="7" class="empty-cell">${query ? 'Nenhum produto encontrado.' : 'Nenhuma receita cadastrada.'}</td>
    </tr>`;
  };
  document.querySelector('#flavor-search').addEventListener('input', draw);
  draw();
}
