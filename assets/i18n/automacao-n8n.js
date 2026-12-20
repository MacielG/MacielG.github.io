(window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({
  "strings": {
    "__title__": [
      "n8n automation — form → spreadsheet → WhatsApp (demo)",
      "Automatización n8n — formulario → planilla → WhatsApp (demo)"
    ],
    "Automação n8n — pedido entra, planilha grava, WhatsApp avisa (demo)": [
      "n8n automation — an order comes in, the spreadsheet records it, WhatsApp notifies (demo)",
      "Automatización n8n — entra un pedido, la planilla lo registra, WhatsApp avisa (demo)"
    ],
    "A arquitetura de uma automação real no n8n: o cliente preenche um formulário de pedido, o pedido é gravado numa planilha e a loja recebe o aviso no WhatsApp na mesma hora — sem ninguém copiar e colar nada. Baixe o JSON da estrutura, importe no seu n8n e veja o desenho montado no canvas: o formulário de entrada e a descrição de cada etapa. Os nós de produção configurados (planilha e WhatsApp ligados às contas) são montados na entrega — é lá que a automação passa a rodar no ambiente de quem contratou.": [
      "The architecture of a real automation in n8n: the customer fills in an order form, the order is recorded in a spreadsheet and the store gets the notice on WhatsApp right away — with nobody copying and pasting anything. Download the structure JSON, import it into your n8n and see the design assembled on the canvas: the input form and the description of each step. The configured production nodes (spreadsheet and WhatsApp connected to the accounts) are set up at delivery — that is where the automation starts running in the client's own environment.",
      "La arquitectura de una automatización real en n8n: el cliente completa un formulario de pedido, el pedido se registra en una planilla y la tienda recibe el aviso por WhatsApp en el acto — sin que nadie copie y pegue nada. Descarga el JSON de la estructura, impórtalo en tu n8n y mira el diseño armado en el canvas: el formulario de entrada y la descripción de cada etapa. Los nodos de producción configurados (planilla y WhatsApp conectados a las cuentas) se montan en la entrega — ahí es donde la automatización empieza a funcionar en el entorno de quien contrató."
    ],
    "Baixar a estrutura do workflow (.json)": [
      "Download the workflow structure (.json)",
      "Descargar la estructura del workflow (.json)"
    ],
    "O que é o n8n": [
      "What is n8n",
      "Qué es n8n"
    ],
    "O fluxo, nó a nó": [
      "The flow, node by node",
      "El flujo, nodo a nodo"
    ],
    "1 · Formulário de pedido": [
      "1 · Order form",
      "1 · Formulario de pedido"
    ],
    "Página pública do n8n com nome, telefone, produto, quantidade e observação. É a porta de entrada do pedido.": [
      "A public n8n page with name, phone, product, quantity and notes. It is the order's entry point.",
      "Página pública de n8n con nombre, teléfono, producto, cantidad y observaciones. Es la puerta de entrada del pedido."
    ],
    "2 · Organizar dados": [
      "2 · Organize data",
      "2 · Organizar datos"
    ],
    "Padroniza os campos e carimba data/hora (fuso de São Paulo), para a planilha e a mensagem saírem sempre no mesmo formato.": [
      "Standardizes the fields and stamps the date/time (São Paulo time zone), so the spreadsheet and the message always come out in the same format.",
      "Estandariza los campos y registra fecha y hora (zona horaria de São Paulo), para que la planilla y el mensaje salgan siempre en el mismo formato."
    ],
    "3 · Salvar na planilha": [
      "3 · Save to the spreadsheet",
      "3 · Guardar en la planilla"
    ],
    "Acrescenta uma linha por pedido na aba \"Pedidos\": recebido_em, nome, telefone, produto, quantidade, observação.": [
      "Adds one row per order to the \"Pedidos\" tab: recebido_em, nome, telefone, produto, quantidade, observação.",
      "Agrega una fila por pedido en la pestaña \"Pedidos\": recebido_em, nome, telefone, produto, quantidade, observação."
    ],
    "4 · Avisar no WhatsApp": [
      "4 · Notify on WhatsApp",
      "4 · Avisar por WhatsApp"
    ],
    "Manda a mensagem de \"novo pedido\" para o número da loja, com os dados já formatados.": [
      "Sends the \"new order\" message to the store's number, with the data already formatted.",
      "Envía el mensaje de \"nuevo pedido\" al número de la tienda, con los datos ya formateados."
    ],
    "A mensagem que a loja recebe": [
      "The message the store receives",
      "El mensaje que recibe la tienda"
    ],
    "(Exemplo com dados fictícios, no formato que a mensagem de aviso usa.)": [
      "(Example with fictional data, in the format the notice message uses.)",
      "(Ejemplo con datos ficticios, en el formato que usa el mensaje de aviso.)"
    ],
    "Como importar e ver a estrutura": [
      "How to import and view the structure",
      "Cómo importar y ver la estructura"
    ],
    "Importar": [
      "Import",
      "Importar"
    ],
    "Baixe o arquivo": [
      "Download the file",
      "Descarga el archivo"
    ],
    "no botão acima": [
      "from the button above",
      "desde el botón de arriba"
    ],
    "No n8n, abra": [
      "In n8n, open",
      "En n8n, abre"
    ],
    "e selecione o arquivo": [
      "and select the file",
      "y selecciona el archivo"
    ],
    "Você verá no canvas o formulário de entrada e uma nota descrevendo cada etapa do fluxo": [
      "On the canvas you will see the input form and a note describing each step of the flow",
      "En el canvas verás el formulario de entrada y una nota que describe cada etapa del flujo"
    ],
    "O que é montado na entrega": [
      "What is set up at delivery",
      "Lo que se monta en la entrega"
    ],
    "Os nós de produção": [
      "The production nodes",
      "Los nodos de producción"
    ],
    "configurados": [
      "configured",
      "configurados"
    ],
    ": organização dos campos (expressões), planilha (credencial, planilha/aba e mapeamento de colunas) e WhatsApp (credencial da API, números e template final)": [
      ": field organization (expressions), spreadsheet (credential, spreadsheet/tab and column mapping) and WhatsApp (API credential, numbers and final template)",
      ": organización de los campos (expresiones), planilla (credencial, planilla/pestaña y mapeo de columnas) y WhatsApp (credencial de la API, números y plantilla final)"
    ],
    "A ligação com as": [
      "The connection to the",
      "La conexión con las"
    ],
    "contas reais": [
      "real accounts",
      "cuentas reales"
    ],
    "de quem contratou — Google e WhatsApp Business": [
      "of the client who hired the service — Google and WhatsApp Business",
      "de quien contrató — Google y WhatsApp Business"
    ],
    "Ativação do workflow e": [
      "Workflow activation and an",
      "Activación del workflow y una"
    ],
    "teste de ponta a ponta": [
      "end-to-end test",
      "prueba de punta a punta"
    ],
    "com um pedido real de teste": [
      "with a real test order",
      "con un pedido real de prueba"
    ],
    "Onde isso vira serviço": [
      "Where this becomes a service",
      "Dónde se convierte en servicio"
    ],
    "Pedido de formulário/site caindo organizado na planilha": [
      "Form/website orders landing organized in the spreadsheet",
      "Pedidos de formulario/sitio llegando organizados a la planilla"
    ],
    "Aviso instantâneo de lead novo para a equipe": [
      "Instant notice of a new lead for the team",
      "Aviso instantáneo de un lead nuevo para el equipo"
    ],
    "Cadastro de cliente alimentando CRM e planilha ao mesmo tempo": [
      "Customer sign-ups feeding the CRM and the spreadsheet at the same time",
      "Registros de clientes alimentando el CRM y la planilla al mismo tiempo"
    ],
    "Lembretes e confirmações automáticas a partir de uma base": [
      "Automatic reminders and confirmations from a database",
      "Recordatorios y confirmaciones automáticas a partir de una base"
    ],
    "Transparência:": [
      "Transparency:",
      "Transparencia:"
    ],
    "o JSON público traz a arquitetura do fluxo e o formulário de entrada — nenhum acesso real é distribuído e nenhum nó de produção vai configurado. O que a demo prova é o desenho da automação, montado e exportado no formato oficial do n8n; a versão rodando, ligada às contas do cliente, é a entrega.": [
      "the public JSON contains the flow's architecture and the input form — no real access is distributed and no production node comes configured. What the demo proves is the automation's design, assembled and exported in n8n's official format; the running version, connected to the client's accounts, is the delivery.",
      "el JSON público trae la arquitectura del flujo y el formulario de entrada — no se distribuye ningún acceso real y ningún nodo de producción va configurado. Lo que la demo prueba es el diseño de la automatización, armado y exportado en el formato oficial de n8n; la versión en funcionamiento, conectada a las cuentas del cliente, es la entrega."
    ],
    "Demonstração com produtos e números 100% fictícios. Estrutura montada no formato de exportação do n8n (Form Trigger + notas de arquitetura das etapas Set, Google Sheets e WhatsApp Business Cloud).": [
      "Demonstration with 100% fictional products and numbers. Structure assembled in n8n's export format (Form Trigger + architecture notes for the Set, Google Sheets and WhatsApp Business Cloud steps).",
      "Demostración con productos y números 100% ficticios. Estructura armada en el formato de exportación de n8n (Form Trigger + notas de arquitectura de las etapas Set, Google Sheets y WhatsApp Business Cloud)."
    ],
    "Formulário · Planilha · WhatsApp · Sem copiar e colar ·": [
      "Form · Spreadsheet · WhatsApp · No copy and paste ·",
      "Formulario · Planilla · WhatsApp · Sin copiar y pegar ·"
    ]
  },
  "rules": []
});
