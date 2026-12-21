/* Dicionário da apresentação /projetos/voice-interviewer (Ordem 9) — PT fonte → [EN, ES].
   Os blocos de comando/saída ficam fora da tradução
   (data-i18n-skip na página): saída de terminal não se traduz. */
(window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({
  "strings": {
    "__title__": [
      "VoiceInterviewer — voice interviewer with Twilio — GC Solutions",
      "VoiceInterviewer — entrevistador por voz con Twilio — GC Solutions"
    ],
    "__meta__": [
      "VoiceInterviewer: an automated voice interviewer — an Express + Twilio back end that runs the interview over the phone (questions by synthesized voice, answers recorded), a questions/responses API, MongoDB and a React front end. Partial function proven on Dec 20, 2026: the back end installs, boots and answers its routes; the front end is not wired to the API yet and a real call depends on the owner's credentials, configured locally and kept out of the repository.",
      "VoiceInterviewer: entrevistador automático por voz — backend Express + Twilio que conduce la entrevista por teléfono (preguntas por voz sintetizada, respuestas grabadas), API de preguntas y respuestas, MongoDB y front React. Función parcial probada el 20/12/2026: el backend instala, arranca y responde a las rutas; el front aún no está conectado a la API y la llamada real depende de las credenciales del dueño, configuradas localmente y fuera del repositorio."
    ],
    "Voltar para todos os projetos": [
      "Back to all projects",
      "Volver a todos los proyectos"
    ],
    "← Todos os projetos": [
      "← All projects",
      "← Todos los proyectos"
    ],
    "VoiceInterviewer — entrevistas por voz, sozinho": [
      "VoiceInterviewer — voice interviews, on its own",
      "VoiceInterviewer — entrevistas por voz, solo"
    ],
    "Um entrevistador que liga sozinho: o backend chama o candidato, faz as perguntas do roteiro com voz sintetizada, grava as respostas e guarda tudo — para a triagem inicial não consumir horas de conversa repetida.": [
      "An interviewer that makes the call on its own: the back end phones the candidate, asks the script's questions with a synthesized voice, records the answers and stores everything — so the initial screening does not consume hours of repeated conversation.",
      "Un entrevistador que llama solo: el backend llama al candidato, hace las preguntas del guion con voz sintetizada, graba las respuestas y lo guarda todo — para que la selección inicial no consuma horas de conversación repetida."
    ],
    "Programação & sistemas": [
      "Programming & systems",
      "Programación y sistemas"
    ],
    "Aplicação de voz — Node.js + Twilio": [
      "Voice application — Node.js + Twilio",
      "Aplicación de voz — Node.js + Twilio"
    ],
    "Função parcial provada · 20/12/2026": [
      "Partial function proven · Dec 20, 2026",
      "Función parcial probada · 20/12/2026"
    ],
    "Código no GitHub": [
      "Code on GitHub",
      "Código en GitHub"
    ],
    "Sem demo no navegador: o fluxo real é uma ligação telefônica conduzida pelo Twilio. Aqui, a prova é a execução real do backend — instalação, boot e resposta das rotas, abaixo.": [
      "No browser demo: the real flow is a phone call driven by Twilio. Here, the proof is the back end's real execution — installation, boot and route responses, below.",
      "Sin demo en el navegador: el flujo real es una llamada telefónica conducida por Twilio. Aquí, la prueba es la ejecución real del backend — instalación, arranque y respuesta de las rutas, abajo."
    ],
    "Decoração temática da página — não é tela do aplicativo.": [
      "Thematic page decoration — it is not a screen of the application.",
      "Decoración temática de la página — no es una pantalla de la aplicación."
    ],
    "Evidência de teste": [
      "Test evidence",
      "Evidencia de test"
    ],
    "Os resultados medidos da execução do backend, sem edição: ele instala a partir do manifesto que faltava, sobe mesmo sem o banco no ar e responde a uma rota real com o erro tratado — não com uma queda.": [
      "The measured results of the back end's execution, unedited: it installs from the manifest that was missing, boots even with the database down and answers a real route with the handled error — not with a crash.",
      "Los resultados medidos de la ejecución del backend, sin editar: instala desde el manifiesto que faltaba, arranca incluso sin la base de datos y responde a una ruta real con el error tratado — no con una caída."
    ],
    "O que faz e como roda": [
      "What it does and how to run it",
      "Qué hace y cómo se ejecuta"
    ],
    "Conduz a entrevista por telefone: o endpoint POST /interview devolve o TwiML que cumprimenta o candidato, faz cada pergunta guardada com voz sintetizada e grava as respostas.": [
      "It runs the interview over the phone: the POST /interview endpoint returns the TwiML that greets the candidate, asks each stored question with a synthesized voice and records the answers.",
      "Conduce la entrevista por teléfono: el endpoint POST /interview devuelve el TwiML que saluda al candidato, hace cada pregunta guardada con voz sintetizada y graba las respuestas."
    ],
    "API de perguntas e respostas: GET/POST /api/questions administra o roteiro da entrevista; GET /api/responses lista as entrevistas guardadas.": [
      "Questions and responses API: GET/POST /api/questions manages the interview script; GET /api/responses lists the stored interviews.",
      "API de preguntas y respuestas: GET/POST /api/questions administra el guion de la entrevista; GET /api/responses lista las entrevistas guardadas."
    ],
    "Respostas persistidas no MongoDB (via Mongoose): cada entrevista guarda o número chamado e o conjunto de respostas.": [
      "Answers persisted in MongoDB (via Mongoose): each interview stores the number called and the set of answers.",
      "Respuestas persistidas en MongoDB (vía Mongoose): cada entrevista guarda el número llamado y el conjunto de respuestas."
    ],
    "Front-end React para acompanhar as entrevistas — presente no repositório, ainda não ligado à API (declarado na prova, abaixo).": [
      "A React front end to follow the interviews — present in the repository, not wired to the API yet (declared in the proof, below).",
      "Front-end React para acompañar las entrevistas — presente en el repositorio, aún no conectado a la API (declarado en la prueba, abajo)."
    ],
    "Para rodar o backend, são estes os passos — e a ligação acontece apontando o webhook de voz do Twilio para o POST /interview:": [
      "To run the back end, these are the steps — and the call happens by pointing Twilio's voice webhook to POST /interview:",
      "Para ejecutar el backend, estos son los pasos — y la llamada ocurre apuntando el webhook de voz de Twilio al POST /interview:"
    ],
    "Prova de teste": [
      "Test proof",
      "Prueba de test"
    ],
    "Função: parcial · teste executado em 20/12/2026": [
      "Function: partial · test run on Dec 20, 2026",
      "Función: parcial · prueba ejecutada el 20/12/2026"
    ],
    "O que está provado em execução: o backend instala (157 pacotes, exit 0), sobe e serve as rotas, tratando o erro de banco fora do ar sem cair. As peças que faltavam foram encontradas medindo: o backend não tinha package.json — não havia como instalar nem rodar (criado, commit 11950b86) — e o README afirmava uma estrutura que o teste desmentiu (reescrito com o estado real, commit e272d3d9).": [
      "What is proven in execution: the back end installs (157 packages, exit 0), boots and serves its routes, handling the database-down error without crashing. The missing pieces were found by measuring: the back end had no package.json — there was no way to install or run it (created, commit 11950b86) — and the README claimed a structure the test disproved (rewritten with the real state, commit e272d3d9).",
      "Lo que está probado en ejecución: el backend instala (157 paquetes, exit 0), arranca y sirve las rutas, tratando el error de base de datos caída sin caerse. Las piezas que faltaban se encontraron midiendo: el backend no tenía package.json — no había cómo instalarlo ni ejecutarlo (creado, commit 11950b86) — y el README afirmaba una estructura que la prueba desmintió (reescrito con el estado real, commit e272d3d9)."
    ],
    "Segurança, no estado atual: um arquivo .env com credenciais chegou a ser versionado neste repositório. Ele foi removido da árvore atual, o .gitignore passou a barrá-lo e um .env.example sem valores tomou o lugar (commits 9eccf3cb, 7c86f4d3 e 0da45323); e as credenciais foram rotacionadas nas contas — o console do Twilio confirma o token novo como o primário, e o MongoDB Atlas confirmou a troca da senha. Os valores atuais vivem só no arquivo local do dono, fora do repositório.": [
      "Security, in the current state: a .env file with credentials was once versioned in this repository. It was removed from the current tree, .gitignore now blocks it and a value-free .env.example took its place (commits 9eccf3cb, 7c86f4d3 and 0da45323); and the credentials were rotated in the accounts — Twilio's console confirms the new token as the primary one, and MongoDB Atlas confirmed the password change. The current values live only in the owner's local file, outside the repository.",
      "Seguridad, en el estado actual: un archivo .env con credenciales llegó a ser versionado en este repositorio. Fue eliminado del árbol actual, el .gitignore pasó a bloquearlo y un .env.example sin valores ocupó su lugar (commits 9eccf3cb, 7c86f4d3 y 0da45323); y las credenciales fueron rotadas en las cuentas — la consola de Twilio confirma el token nuevo como el primario, y MongoDB Atlas confirmó el cambio de contraseña. Los valores actuales viven solo en el archivo local del dueño, fuera del repositorio."
    ],
    "Os limites, nomeados: o front-end React ainda não está ligado à API; e a prova de ponta a ponta — uma ligação real, com pergunta feita e resposta gravada — aguarda o dono colar os valores novos, do cofre dele, no .env local do projeto. Sem isso, o que está provado é o servidor; a conversa por telefone, ainda não.": [
      "The limits, named: the React front end is not wired to the API yet; and the end-to-end proof — a real call, with a question asked and an answer recorded — awaits the owner pasting the new values, from his vault, into the project's local .env. Without that, what is proven is the server; the phone conversation, not yet.",
      "Los límites, nombrados: el front-end React aún no está conectado a la API; y la prueba de punta a punta — una llamada real, con pregunta hecha y respuesta grabada — espera que el dueño pegue los valores nuevos, de su bóveda, en el .env local del proyecto. Sin eso, lo que está probado es el servidor; la conversación por teléfono, todavía no."
    ],
    "Francisco Morato e região · atendimento online": [
      "Francisco Morato and region · online service",
      "Francisco Morato y región · atención en línea"
    ]
  }
});
