/* GC Solutions — dicionário PT→EN/ES da demo "sistema-pedidos".
   CRUD coberto: tabelas, botões, status, KPIs, erros/confirmações de tela e
   unidades (rules). NÃO traduzidos (dado persistido): nomes de produtos,
   categorias, clientes e "Distribuidora Vale Verde"; diálogos confirm() do
   navegador e o conteúdo dos CSVs exportados não são DOM. Valores BRL
   mantêm o formato pt-BR gerado pelo script. */
(window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({
  strings: {
    "Produtos · Pedidos · Estoque · CSV · Módulos ·": [
      "Products · Orders · Stock · CSV · Modules ·",
      "Productos · Pedidos · Inventario · CSV · Módulos ·"
    ],
    "__title__": [
      "Order and inventory system — web module (demo)",
      "Sistema de pedidos e inventario — módulo web (demo)"
    ],
    "Sistemas sob demanda": [
      "Custom systems",
      "Sistemas a medida"
    ],
    "Demo funcional": [
      "Working demo",
      "Demo funcional"
    ],
    "Um sistema de verdade, em módulos.": [
      "A real system, in modules.",
      "Un sistema de verdad, en módulos."
    ],
    "Módulo funcional de": [
      "Working module for",
      "Módulo funcional de"
    ],
    "pedidos e estoque": [
      "orders and inventory",
      "pedidos e inventario"
    ],
    "rodando 100% no navegador: cadastra, edita, exclui e busca produtos; lança pedidos que baixam o estoque; acompanha status; totaliza e exporta CSV. É a fatia-modelo do formato \"sistema sob demanda em módulos\" — cada módulo novo entra ao lado dos que já existem. Dados fictícios da": [
      "running 100% in the browser: it registers, edits, deletes and searches products; places orders that draw down stock; tracks status; totals and exports CSV. It is the model slice of the \"custom system in modules\" format — each new module joins the ones that already exist. Fictional data from",
      "funcionando 100% en el navegador: registra, edita, elimina y busca productos; registra pedidos que descuentan el inventario; sigue el estado; totaliza y exporta CSV. Es la porción modelo del formato «sistema a medida en módulos»: cada módulo nuevo entra junto a los que ya existen. Datos ficticios de"
    ],
    ", salvos só no seu navegador.": [
      ", saved only in your browser.",
      ", guardados solo en tu navegador."
    ],
    "Produtos": [
      "Products",
      "Productos"
    ],
    "Pedidos": [
      "Orders",
      "Pedidos"
    ],
    "Resumo e exportação": [
      "Summary and export",
      "Resumen y exportación"
    ],
    "Produto": [
      "Product",
      "Producto"
    ],
    "Categoria": [
      "Category",
      "Categoría"
    ],
    "Preço (R$)": [
      "Price (R$)",
      "Precio (R$)"
    ],
    "Estoque (un.)": [
      "Stock (units)",
      "Stock (uds.)"
    ],
    "Adicionar": [
      "Add",
      "Agregar"
    ],
    "Cancelar": [
      "Cancel",
      "Cancelar"
    ],
    "Buscar produto": [
      "Search product",
      "Buscar producto"
    ],
    "Cliente": [
      "Customer",
      "Cliente"
    ],
    "Quantidade": [
      "Quantity",
      "Cantidad"
    ],
    "Lançar pedido": [
      "Place order",
      "Registrar pedido"
    ],
    "Ex.: Arroz tipo 1 — 5 kg": [
      "E.g.: Arroz tipo 1 — 5 kg",
      "Ej.: Arroz tipo 1 — 5 kg"
    ],
    "Ex.: Mercearia": [
      "E.g.: Grocery",
      "Ej.: Abarrotes"
    ],
    "Digite para filtrar…": [
      "Type to filter…",
      "Escribe para filtrar…"
    ],
    "Ex.: Mercadinho Bom Preço": [
      "E.g.: Mercadinho Bom Preço",
      "Ej.: Mercadinho Bom Preço"
    ],
    "Exportar produtos (CSV)": [
      "Export products (CSV)",
      "Exportar productos (CSV)"
    ],
    "Exportar pedidos (CSV)": [
      "Export orders (CSV)",
      "Exportar pedidos (CSV)"
    ],
    "Apagar dados e voltar ao exemplo": [
      "Erase data and return to the example",
      "Borrar datos y volver al ejemplo"
    ],
    "Como os módulos se encaixam": [
      "How the modules fit together",
      "Cómo encajan los módulos"
    ],
    "O código desta página é dividido em módulos comentados:": [
      "This page's code is divided into commented modules:",
      "El código de esta página está dividido en módulos comentados:"
    ],
    "Dados": [
      "Data",
      "Datos"
    ],
    "(guardar/carregar),": [
      "(save/load),",
      "(guardar/cargar),"
    ],
    "e": [
      "and",
      "y"
    ],
    "Relatório": [
      "Report",
      "Informe"
    ],
    ". Um próximo módulo — financeiro, entregas, usuários — entra como uma seção nova usando a mesma base de dados, sem reescrever os existentes. É assim que o sistema cresce por fatias pagas separadamente.": [
      ". A next module — finance, deliveries, users — comes in as a new section using the same database, without rewriting the existing ones. That is how the system grows in separately paid slices.",
      ". Un próximo módulo — finanzas, entregas, usuarios — entra como una sección nueva usando la misma base de datos, sin reescribir los existentes. Así es como el sistema crece por porciones pagadas por separado."
    ],
    "O que muda na versão do cliente": [
      "What changes in the client's version",
      "Qué cambia en la versión del cliente"
    ],
    "A lógica de negócio (cadastros, baixa de estoque, status, relatórios) é a mesma. O que entra na produção é a camada que esta demo não tem: servidor, banco de dados compartilhado, login por usuário e backup — ver a caixa abaixo.": [
      "The business logic (registrations, stock drawdown, status, reports) is the same. What production adds is the layer this demo doesn't have: server, shared database, per-user login and backup — see the box below.",
      "La lógica de negocio (registros, descuento de inventario, estado, informes) es la misma. Lo que entra en producción es la capa que esta demo no tiene: servidor, base de datos compartida, inicio de sesión por usuario y respaldo: ver el cuadro de abajo."
    ],
    "O que esta demo NÃO entrega (fica atrás do contrato):": [
      "What this demo does NOT include (it stays behind the contract):",
      "Lo que esta demo NO entrega (queda detrás del contrato):"
    ],
    "a camada de produção — banco de dados no servidor, acesso multiusuário com login e permissões, backup automático, relatórios fiscais e integração com outros sistemas. Aqui tudo roda no seu navegador, com dados fictícios limitados, para você testar a lógica funcionando. O sistema da sua empresa, acessível pela equipe inteira, é o serviço.": [
      "the production layer — server database, multi-user access with login and permissions, automatic backup, tax reports and integration with other systems. Here everything runs in your browser, with limited fictional data, so you can test the logic working. Your company's system, accessible to the whole team, is the service.",
      "la capa de producción: base de datos en el servidor, acceso multiusuario con inicio de sesión y permisos, respaldo automático, informes fiscales e integración con otros sistemas. Aquí todo funciona en tu navegador, con datos ficticios limitados, para que pruebes la lógica funcionando. El sistema de tu empresa, accesible para todo el equipo, es el servicio."
    ],
    "Transparência:": [
      "Transparency:",
      "Transparencia:"
    ],
    "os dados ficam salvos apenas no armazenamento local do seu navegador (localStorage) e o botão \"Apagar dados\" remove tudo. Nenhuma informação sai desta página.": [
      "the data is saved only in your browser's local storage (localStorage) and the \"Erase data\" button removes everything. No information leaves this page.",
      "los datos se guardan solo en el almacenamiento local de tu navegador (localStorage) y el botón «Borrar datos» lo elimina todo. Ninguna información sale de esta página."
    ],
    "Demonstração de módulo de sistema web — GC Solutions. Empresa, produtos e clientes 100% fictícios.": [
      "Web system module demonstration — GC Solutions. Company, products and customers 100% fictional.",
      "Demostración de módulo de sistema web — GC Solutions. Empresa, productos y clientes 100% ficticios."
    ],
    "← Voltar ao portfólio": [
      "← Back to the portfolio",
      "← Volver al portafolio"
    ],
    "Ações": [
      "Actions",
      "Acciones"
    ],
    "Preço": [
      "Price",
      "Precio"
    ],
    "Estoque": [
      "Stock",
      "Stock"
    ],
    "Nenhum produto encontrado.": [
      "No product found.",
      "Ningún producto encontrado."
    ],
    "Nenhum pedido lançado ainda.": [
      "No orders placed yet.",
      "Aún no se ha registrado ningún pedido."
    ],
    "Editar": [
      "Edit",
      "Editar"
    ],
    "Excluir": [
      "Delete",
      "Eliminar"
    ],
    "Salvar alterações": [
      "Save changes",
      "Guardar cambios"
    ],
    "Novo": [
      "New",
      "Nuevo"
    ],
    "Em preparo": [
      "In preparation",
      "En preparación"
    ],
    "Entregue": [
      "Delivered",
      "Entregado"
    ],
    "Cancelado": [
      "Cancelled",
      "Cancelado"
    ],
    "Data": [
      "Date",
      "Fecha"
    ],
    "Qtd": [
      "Qty",
      "Cant."
    ],
    "produtos cadastrados": [
      "registered products",
      "productos registrados"
    ],
    "itens em estoque": [
      "items in stock",
      "artículos en stock"
    ],
    "valor em estoque": [
      "stock value",
      "valor en stock"
    ],
    "pedidos em aberto": [
      "open orders",
      "pedidos abiertos"
    ],
    "total em pedidos (não cancelados)": [
      "total in orders (not cancelled)",
      "total en pedidos (no cancelados)"
    ],
    "⚠ Produto não encontrado.": [
      "⚠ Product not found.",
      "⚠ Producto no encontrado."
    ],
    "⚠ Quantidade precisa ser maior que zero.": [
      "⚠ Quantity must be greater than zero.",
      "⚠ La cantidad debe ser mayor que cero."
    ],
    "Pedido lançado e estoque atualizado.": [
      "Order placed and stock updated.",
      "Pedido registrado e inventario actualizado."
    ]
  },
  rules: [
    [
      "^−(\\d+) un\\. em pedidos$",
      "",
      "−$1 un. in orders",
      "−$1 un. en pedidos"
    ],
    [
      "^⚠ Estoque insuficiente: há (\\d+) un\\. de (.+)\\.$",
      "",
      "⚠ Insufficient stock: there are only $1 units of $2.",
      "⚠ Stock insuficiente: solo hay $1 uds. de $2."
    ],
    [
      "^(\\d+) un\\. ⚠$",
      "",
      "$1 units ⚠",
      "$1 uds. ⚠"
    ],
    [
      "^(\\d+) un\\.$",
      "",
      "$1 units",
      "$1 uds."
    ],
    [
      "^(.+) \\((\\d+) un\\.\\)$",
      "",
      "$1 ($2 units)",
      "$1 ($2 uds.)"
    ]
  ]
});
