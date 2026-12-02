export function init({ data, save, toast, escapeHtml: esc }) {
  const select = document.querySelector('#flavor-select');
  select.innerHTML = data.flavors.map(item => `<option value="${esc(item.code)}">${esc(item.code)} · ${esc(item.name)}</option>`).join('');
  if (!data.flavors.length) select.innerHTML = '<option value="">Cadastre um produto primeiro</option>';
  const lineSelect = document.querySelector('#line-select');
  if (lineSelect && Array.isArray(data.lines) && data.lines.length) {
    lineSelect.innerHTML = data.lines.map(item => `<option value="${esc(item.name)}">${esc(item.name)}</option>`).join('');
  }
  const tankOptions = document.querySelector('#tank-options');
  if (tankOptions && Array.isArray(data.tanks)) {
    tankOptions.innerHTML = data.tanks.map(item => `<option value="${esc(item.name)}"></option>`).join('');
  }
  document.querySelector('#schedule-form').addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const flavor = data.flavors.find(item => item.code === values.code);
    if (!flavor) return toast('Cadastre uma receita antes de programar uma ordem.');
    data.orders.push({
      id: `OPX-${String(Date.now()).slice(-5)}`, product: flavor.name, code: flavor.code,
      line: values.line, tank: values.tank || 'A definir', qty: Number(values.qty),
      produced: 0, start: values.start, date: values.date.split('-').reverse().join('/'),
      status: 'Aguardando', note: values.note,
    });
    save(); location.hash = '/queue'; toast('Programação adicionada à fila.');
  });
}
