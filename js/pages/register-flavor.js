export function init({ data, save, toast, escapeHtml: esc }) {
  const body = document.querySelector('#flavor-table');
  const draw = () => {
    document.querySelector('#flavor-count').textContent = `${data.flavors.length} receitas cadastradas`;
    body.innerHTML = data.flavors.map(item => `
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
    if (!data.flavors.length) body.innerHTML = `<tr>
    <td colspan="7" class="empty-cell">Nenhum produto cadastrado.</td>
    </tr>`;
  };
  document.querySelector('#flavor-form').addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (data.flavors.some(item => item.code === values.code)) return toast('Já existe um produto com este código.');
    data.flavors.push({ ...values, volume: Number(values.volume || 0) });
    save(); event.currentTarget.reset(); draw(); toast('Produto cadastrado.');
  });
  draw();
}
