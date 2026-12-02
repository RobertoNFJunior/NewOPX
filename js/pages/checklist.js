const checks = [
  'Sequência de adição conferida', 'Brix dentro da especificação',
  'Concentração aprovada', 'Produto liberado pelo laboratório',
  'Tanque limpo e sanitizado', 'CIP realizado e registrado',
  'Lançamento efetuado no SAP', 'Inspetor responsável identificado',
];

export function init({ data, save, toast, orderId }) {
  const order = data.orders.find(item => item.id === orderId) || {};
  const saved = data.checklists[orderId] || {};
  document.querySelector('#check-subtitle').textContent = order.id ? `Ordem ${order.id} · ${order.product}` : 'Preencha os dados do checklist.';
  document.querySelector('#check-order').value = order.id || '';
  document.querySelector('#check-product').value = order.product || '';
  const form = document.querySelector('#check-form');
  for (const field of ['tank', 'quantity']) if (order[field] != null) form.elements[field].value = order[field];
  for (const [name, value] of Object.entries(saved)) {
    if (form.elements[name] && form.elements[name].type !== 'checkbox') form.elements[name].value = value;
  }
  document.querySelector('#checklist-items').innerHTML = checks.map((label, index) => `
    <label class="check-row">
    <input type="checkbox" name="check${index}" ${saved[`check${index}`] ? 'checked' : ''}> ${label}</label>`).join('');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    data.checklists[orderId || 'new'] = values;
    save(); toast('Checklist salvo.');
  });
}
