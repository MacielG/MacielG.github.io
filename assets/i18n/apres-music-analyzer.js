/* Dicionário da apresentação /projetos/music-analyzer (Ordem 9) — PT fonte → [EN, ES].
   Os blocos de comando/pytest ficam fora da tradução
   (data-i18n-skip na página): comando e saída de terminal não se traduzem. */
(window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({
  strings: {
  "__title__": [
    "MusicAnalyzer — audio turned into MIDI and chords — GC Solutions",
    "MusicAnalyzer — audio convertido en MIDI y cifrados — GC Solutions"
  ],
  "__meta__": [
    "MusicAnalyzer: an open-source Python tool that separates audio into stems, transcribes notes to MIDI and generates guitar chords — FastAPI API, Streamlit interface and async tasks. Function proven in the logic and the API on Dec 20, 2026 (20 tests passing); the upload test needs a Redis server, a caveat stated on the page.",
    "MusicAnalyzer: herramienta open source en Python que separa el audio en stems, transcribe las notas a MIDI y genera cifrados de guitarra — API FastAPI, interfaz Streamlit y tareas asíncronas. Función probada en la lógica y en la API el 20/12/2026 (20 tests pasando); el test de subida pide un servidor Redis, salvedad dicha en la página."
  ],
  "Guilherme Maciel · Francisco Morato/SP": [
    "Guilherme Maciel · Francisco Morato/SP, Brazil",
    "Guilherme Maciel · Francisco Morato/SP, Brasil"
  ],
  "← Todos os projetos": [
    "← All projects",
    "← Todos los proyectos"
  ],
  "Ferramenta de código aberto que transforma gravação em material de estudo: separa a música em trilhas (stems), transcreve as notas para MIDI e gera as cifras de violão — o trabalho de horas de transcrição manual virando pipeline.": [
    "An open-source tool that turns a recording into study material: it separates the song into tracks (stems), transcribes the notes to MIDI and generates the guitar chords — hours of manual transcription work turned into a pipeline.",
    "Herramienta de código abierto que transforma una grabación en material de estudio: separa la música en pistas (stems), transcribe las notas a MIDI y genera los cifrados de guitarra — el trabajo de horas de transcripción manual convertido en pipeline."
  ],
  "Programação & sistemas": [
    "Programming & systems",
    "Programación y sistemas"
  ],
  "Vitrine — expertise técnica": [
    "Showcase — technical expertise",
    "Vitrina — experiencia técnica"
  ],
  "Função provada na lógica e na API · 20/12/2026": [
    "Function proven in the logic and the API · Dec 20, 2026",
    "Función probada en la lógica y en la API · 20/12/2026"
  ],
  "Código no GitHub": [
    "Code on GitHub",
    "Código en GitHub"
  ],
  "Sem demo no navegador: é um pipeline local (API FastAPI + interface Streamlit). A demonstração dele é a suíte de testes executada — a evidência está abaixo, com os comandos e os resultados reais.": [
    "No in-browser demo: it is a local pipeline (FastAPI API + Streamlit interface). Its demonstration is the executed test suite — the evidence is below, with the commands and the real results.",
    "Sin demostración en el navegador: es un pipeline local (API FastAPI + interfaz Streamlit). Su demostración es la suite de tests ejecutada — la evidencia está abajo, con los comandos y los resultados reales."
  ],
  "Evidência de teste": [
    "Test evidence",
    "Evidencia de test"
  ],
  "Utilidades, sanitização de nomes e diagramas de acordes: 9 testes, todos passando.": [
    "Utilities, name sanitization and chord diagrams: 9 tests, all passing.",
    "Utilidades, sanitización de nombres y diagramas de acordes: 9 tests, todos pasando."
  ],
  "O coração musical — formas de acordes, voicings e a heurística que monta a tablatura: 8 testes, todos passando.": [
    "The musical core — chord shapes, voicings and the heuristic that builds the tablature: 8 tests, all passing.",
    "El corazón musical — formas de acordes, voicings y la heurística que arma la tablatura: 8 tests, todos pasando."
  ],
  "Banco de dados e API FastAPI: 3 passando. A única falha é o teste de upload, que exige um servidor Redis no ar (o broker da fila Celery) — a pilha do erro mostra o serviço faltando, não um defeito do código.": [
    "Database and FastAPI API: 3 passing. The only failure is the upload test, which requires a running Redis server (the Celery queue broker) — the error stack shows the missing service, not a code defect.",
    "Base de datos y API FastAPI: 3 pasando. La única falla es el test de subida, que exige un servidor Redis en línea (el broker de la fila Celery) — la pila del error muestra el servicio faltante, no un defecto del código."
  ],
  "O que faz e como roda": [
    "What it does and how to run it",
    "Qué hace y cómo se ejecuta"
  ],
  "O projeto recebe um áudio e devolve o material para estudar a música: as trilhas separadas, as notas transcritas e a cifra montada. Por dentro, é um sistema completo — núcleo de análise, API, fila de tarefas assíncronas e interface web — não um script solto.": [
    "The project takes an audio file and returns the material to study the song: the separated tracks, the transcribed notes and the assembled chords. Inside, it is a complete system — analysis core, API, async task queue and web interface — not a loose script.",
    "El proyecto recibe un audio y devuelve el material para estudiar la música: las pistas separadas, las notas transcritas y el cifrado armado. Por dentro, es un sistema completo — núcleo de análisis, API, fila de tareas asíncronas e interfaz web — no un script suelto."
  ],
  "Separação de stems (vocais e acompanhamento) com Spleeter.": [
    "Stem separation (vocals and accompaniment) with Spleeter.",
    "Separación de stems (voces y acompañamiento) con Spleeter."
  ],
  "Transcrição de notas em MIDI com Basic Pitch.": [
    "Note transcription to MIDI with Basic Pitch.",
    "Transcripción de notas a MIDI con Basic Pitch."
  ],
  "Cifras e dedilhados com Music21, com detecção de BPM e análise harmônica.": [
    "Chords and fingerings with Music21, with BPM detection and harmonic analysis.",
    "Cifrados y digitaciones con Music21, con detección de BPM y análisis armónico."
  ],
  "API REST com FastAPI e processamento assíncrono com Celery + Redis.": [
    "REST API with FastAPI and async processing with Celery + Redis.",
    "API REST con FastAPI y procesamiento asíncrono con Celery + Redis."
  ],
  "Interface web com Streamlit e metadados em PostgreSQL.": [
    "Web interface with Streamlit and metadata in PostgreSQL.",
    "Interfaz web con Streamlit y metadatos en PostgreSQL."
  ],
  "Para rodar (resumo do README; o passo a passo completo está em docs/INSTALL.md no repositório):": [
    "To run it (README summary; the full step-by-step is in docs/INSTALL.md in the repository):",
    "Para ejecutarlo (resumen del README; el paso a paso completo está en docs/INSTALL.md en el repositorio):"
  ],
  "Prova de teste": [
    "Test evidence",
    "Prueba de funcionamiento"
  ],
  "Função: provada na lógica e na API · teste executado em 20/12/2026": [
    "Function: proven in the logic and the API · test run on Dec 20, 2026",
    "Función: probada en la lógica y en la API · test ejecutado el 20/12/2026"
  ],
  "A suíte do projeto foi executada em camadas, com as dependências declaradas no Poetry: 20 testes passando — 9 de utilidades, sanitização e diagramas de acordes, 8 do núcleo musical (formas de acordes, voicings e heurística de tablatura) e 3 de banco de dados e API, com a API respondendo pelo cliente de teste do FastAPI.": [
    "The project's suite was executed in layers, with the dependencies declared in Poetry: 20 tests passing — 9 for utilities, sanitization and chord diagrams, 8 for the musical core (chord shapes, voicings and tablature heuristic) and 3 for database and API, with the API answering through FastAPI's test client.",
    "La suite del proyecto fue ejecutada en capas, con las dependencias declaradas en Poetry: 20 tests pasando — 9 de utilidades, sanitización y diagramas de acordes, 8 del núcleo musical (formas de acordes, voicings y heurística de tablatura) y 3 de base de datos y API, con la API respondiendo por el cliente de test de FastAPI."
  ],
  "Ressalva nomeada: o teste de upload da API não passa neste ambiente porque ele conversa com um servidor Redis de verdade (o broker da fila Celery) e não há Redis aqui — a pilha do erro, com o kombu tentando reconectar, mostra que é o serviço faltando. O pipeline pesado de áudio (separar stems e transcrever com Spleeter/Basic Pitch) também não foi executado nesta rodada: o que está provado é a lógica, as cifras e a API — não a qualidade da transcrição de um áudio real.": [
    "Named caveat: the API upload test does not pass in this environment because it talks to a real Redis server (the Celery queue broker) and there is no Redis here — the error stack, with kombu trying to reconnect, shows it is the missing service. The heavy audio pipeline (separating stems and transcribing with Spleeter/Basic Pitch) was not executed in this round either: what is proven is the logic, the chords and the API — not the transcription quality on a real audio file.",
    "Salvedad nombrada: el test de subida de la API no pasa en este ambiente porque conversa con un servidor Redis real (el broker de la fila Celery) y no hay Redis aquí — la pila del error, con kombu intentando reconectar, muestra que es el servicio faltante. El pipeline pesado de audio (separar stems y transcribir con Spleeter/Basic Pitch) tampoco fue ejecutado en esta ronda: lo que está probado es la lógica, los cifrados y la API — no la calidad de la transcripción de un audio real."
  ],
  "Duas peças de vitrine foram corrigidas pela frente de repos nesta rodada: o repositório não tinha README na raiz (só dentro de docs/) — quem abria o projeto não via nada — e arquivos de cobertura de teste estavam versionados por engano; foram removidos e o .gitignore foi corrigido.": [
    "Two showcase pieces were fixed by the repos front in this round: the repository had no README at the root (only inside docs/) — anyone opening the project saw nothing — and test coverage files had been committed by mistake; they were removed and the .gitignore was fixed.",
    "Dos piezas de vitrina fueron corregidas por el frente de repos en esta ronda: el repositorio no tenía README en la raíz (solo dentro de docs/) — quien abría el proyecto no veía nada — y archivos de cobertura de tests estaban versionados por error; fueron removidos y el .gitignore fue corregido."
  ],
  "Guilherme Maciel · GC Solutions": [
    "Guilherme Maciel · GC Solutions",
    "Guilherme Maciel · GC Solutions"
  ],
  "Francisco Morato e região · atendimento online": [
    "Francisco Morato area · online service",
    "Francisco Morato y región · atención en línea"
  ]
  },
  rules: []
});
