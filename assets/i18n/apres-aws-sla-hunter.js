/* Dicionário da apresentação /projetos/aws-sla-hunter (Ordem 9) — PT fonte → [EN, ES].
   Os blocos de comando/saída ficam fora da tradução
   (data-i18n-skip na página): saída de terminal não se traduz. */
(window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({
  "strings": {
    "__title__": [
      "AWS SLA Hunter — hunter of AWS SLA credits — GC Solutions",
      "AWS SLA Hunter — cazador de créditos de SLA en AWS — GC Solutions"
    ],
    "__meta__": [
      "AWS SLA Hunter: a Python CLI (Boto3) that scans the last 90 days of AWS Health events and points out those eligible for unclaimed SLA credits. Function proven in tests on Dec 20, 2026: the repository's own suite passes 15/15 and the CLI runs with handled errors; a real scan requires valid AWS credentials and a Business or Enterprise support plan — not exercised here.",
      "AWS SLA Hunter: CLI en Python (Boto3) que recorre los eventos de AWS Health de los últimos 90 días y señala los elegibles a crédito de SLA no reclamado. Función probada en los tests el 20/12/2026: la suite del propio repositorio pasa 15/15 y la CLI se ejecuta con error tratado; el escaneo real exige credenciales AWS válidas y plan de soporte Business o Enterprise — no ejercitado aquí."
    ],
    "Voltar para todos os projetos": [
      "Back to all projects",
      "Volver a todos los proyectos"
    ],
    "← Todos os projetos": [
      "← All projects",
      "← Todos los proyectos"
    ],
    "AWS SLA Hunter — créditos de SLA que a AWS deve e ninguém pede": [
      "AWS SLA Hunter — SLA credits AWS owes and nobody claims",
      "AWS SLA Hunter — créditos de SLA que AWS debe y nadie pide"
    ],
    "A AWS deve créditos de SLA quando um serviço cai — mas não avisa ninguém. Esta ferramenta de linha de comando varre os eventos da conta e mostra onde há crédito a reclamar, antes que o prazo passe.": [
      "AWS owes SLA credits when a service goes down — but it does not notify anyone. This command-line tool scans the account's events and shows where there is credit to claim, before the deadline passes.",
      "AWS debe créditos de SLA cuando un servicio cae — pero no avisa a nadie. Esta herramienta de línea de comandos recorre los eventos de la cuenta y muestra dónde hay crédito para reclamar, antes de que venza el plazo."
    ],
    "Programação & sistemas": [
      "Programming & systems",
      "Programación y sistemas"
    ],
    "Ferramenta de nuvem — Python + Boto3": [
      "Cloud tool — Python + Boto3",
      "Herramienta de nube — Python + Boto3"
    ],
    "Função provada nos testes · 20/12/2026": [
      "Function proven in tests · Dec 20, 2026",
      "Función probada en los tests · 20/12/2026"
    ],
    "Código no GitHub": [
      "Code on GitHub",
      "Código en GitHub"
    ],
    "Sem demo no navegador: é uma ferramenta de terminal. A demonstração é a suíte do próprio repositório executada e a CLI rodando, abaixo.": [
      "No browser demo: it is a terminal tool. The demonstration is the repository's own suite executed and the CLI running, below.",
      "Sin demo en el navegador: es una herramienta de terminal. La demostración es la suite del propio repositorio ejecutada y la CLI corriendo, abajo."
    ],
    "Decoração temática da página — não é saída da ferramenta.": [
      "Thematic page decoration — it is not the tool's output.",
      "Decoración temática de la página — no es la salida de la herramienta."
    ],
    "Evidência de teste": [
      "Test evidence",
      "Evidencia de test"
    ],
    "A saída medida da suíte e da execução, sem edição: os 15 testes do repositório passam e a CLI, sem credencial, para com erro tratado — não com uma pilha de exceção.": [
      "The measured output of the suite and the run, unedited: the repository's 15 tests pass and the CLI, with no credential, stops with a handled error — not with an exception stack.",
      "La salida medida de la suite y de la ejecución, sin editar: los 15 tests del repositorio pasan y la CLI, sin credencial, se detiene con error tratado — no con una pila de excepción."
    ],
    "O que faz e como roda": [
      "What it does and how to run it",
      "Qué hace y cómo se ejecuta"
    ],
    "Varre a API do AWS Health (eventos dos últimos 90 dias) e filtra os eventos do tipo issue elegíveis a crédito de SLA.": [
      "It scans the AWS Health API (events from the last 90 days) and filters the issue-type events eligible for SLA credit.",
      "Recorre la API de AWS Health (eventos de los últimos 90 días) y filtra los eventos de tipo issue elegibles a crédito de SLA."
    ],
    "Detecta as credenciais sozinha — SSO, AWS CLI, variáveis de ambiente ou papel IAM — com assistente interativo de configuração:": [
      "It detects the credentials on its own — SSO, AWS CLI, environment variables or an IAM role — with an interactive setup wizard:",
      "Detecta las credenciales sola — SSO, AWS CLI, variables de entorno o rol IAM — con asistente interactivo de configuración:"
    ],
    "Saída de terminal formatada, com tabelas e cores, mostrando os eventos com potencial de crédito.": [
      "Formatted terminal output, with tables and colors, showing the events with credit potential.",
      "Salida de terminal formateada, con tablas y colores, mostrando los eventos con potencial de crédito."
    ],
    "Permissões mínimas, só de leitura: health:DescribeEvents e health:DescribeEventDetails.": [
      "Minimal, read-only permissions: health:DescribeEvents and health:DescribeEventDetails.",
      "Permisos mínimos, solo de lectura: health:DescribeEvents y health:DescribeEventDetails."
    ],
    "Para rodar, são três comandos:": [
      "To run it, three commands:",
      "Para ejecutarla, son tres comandos:"
    ],
    "Prova de teste": [
      "Test proof",
      "Prueba de test"
    ],
    "Função: provada no nível testável sem conta AWS · teste executado em 20/12/2026": [
      "Function: proven at the level testable without an AWS account · test run on Dec 20, 2026",
      "Función: probada en el nivel testeable sin cuenta AWS · prueba ejecutada el 20/12/2026"
    ],
    "O que está provado: a suíte do próprio repositório passa inteira (15 testes em 0,37s), os 5 arquivos Python compilam e a CLI executa de verdade, tratando a ausência de credencial com erro limpo, sem traceback. Nenhuma peça faltava no código nesta rodada — o trabalho foi provar, não corrigir.": [
      "What is proven: the repository's own suite passes in full (15 tests in 0.37s), the 5 Python files compile and the CLI really runs, handling the missing credential with a clean error, no traceback. No piece was missing from the code in this round — the work was to prove, not to fix.",
      "Lo que está probado: la suite del propio repositorio pasa entera (15 tests en 0,37s), los 5 archivos Python compilan y la CLI se ejecuta de verdad, tratando la ausencia de credencial con error limpio, sin traceback. Ninguna pieza faltaba en el código en esta ronda — el trabajo fue probar, no corregir."
    ],
    "O limite, nomeado: a varredura real — os eventos de uma conta de verdade virando uma lista de créditos — NÃO foi exercitada: exige credenciais AWS válidas e plano de suporte Business ou Enterprise, porque a API do AWS Health não abre fora deles. Registrado também, sem reforma: o main.py usa datetime.utcnow(), deprecado nas versões atuais do Python (são os 47 warnings da suíte); a correção é trivial e cosmética, anotada no pacote de evidência do projeto.": [
      "The limit, named: the real scan — a real account's events becoming a list of credits — was NOT exercised: it requires valid AWS credentials and a Business or Enterprise support plan, because the AWS Health API does not open outside them. Also registered, without a rework: main.py uses datetime.utcnow(), deprecated in current Python versions (they are the suite's 47 warnings); the fix is trivial and cosmetic, noted in the project's evidence package.",
      "El límite, nombrado: el escaneo real — los eventos de una cuenta de verdad convirtiéndose en una lista de créditos — NO fue ejercitado: exige credenciales AWS válidas y plan de soporte Business o Enterprise, porque la API de AWS Health no se abre fuera de ellos. Registrado también, sin reforma: main.py usa datetime.utcnow(), deprecado en las versiones actuales de Python (son los 47 warnings de la suite); la corrección es trivial y cosmética, anotada en el paquete de evidencia del proyecto."
    ],
    "Francisco Morato e região · atendimento online": [
      "Francisco Morato and region · online service",
      "Francisco Morato y región · atención en línea"
    ]
  }
});
