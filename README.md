# OPX — reconstrução

Reconstrução local da interface e dos fluxos descritos nos artefatos REA em `../REA_OPX_original/`.

## Abrir

Inicie o servidor local com `node server.js` dentro desta pasta e abra `http://localhost:4173`. Não há dependências para instalar. O servidor é necessário para carregar as páginas e módulos JavaScript separados. Os dados são salvos no `localStorage` do navegador usado.

## Organização

- `pages/` contém o HTML de cada tela.
- `js/app.js` cuida da navegação, persistência e ações compartilhadas.
- `js/pages/` contém a lógica específica de cada tela.
- `css/base.css` contém os estilos comuns; `css/pages/` contém estilos específicos por tela.
- `server.js` serve os arquivos locais para o navegador.

## Áreas incluídas

- Programação de produção, fila de ordens e checklist.
- Encerramento, restauração e exportação CSV de ordens.
- Cadastro e consulta de produtos/receitas.
- Registro e gerenciamento semanal de CIP.

Ordens, produtos e equipamentos começam vazios e são persistidos no navegador. A análise disponível descreve estaticamente a aplicação original e não inclui seu backend ou banco de dados; esta reconstrução não integra com SAP ou serviços externos.
