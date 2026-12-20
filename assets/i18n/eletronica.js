/* GC Solutions — dicionário PT→EN/ES da demo "eletronica".
   Simulador coberto: chips, valores e o LOG (rules com flag g, porque o log
   é um único nó de texto que cresce). NÃO traduzidos: o texto desenhado no
   canvas ("limiar de seco"), o .ino externo e nomes de componentes/marca. */
(window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({
  strings: {
    "ESP32 · Sensores · Histerese · Trava de segurança ·": [
      "ESP32 · Sensors · Hysteresis · Safety lock ·",
      "ESP32 · Sensores · Histéresis · Traba de seguridad ·"
    ],
    "__title__": [
      "Automatic irrigation with ESP32 — electronics/embedded (demo)",
      "Riego automático con ESP32 — electrónica/embedded (demo)"
    ],
    "Eletrônica / embedded": [
      "Electronics / embedded",
      "Electrónica / embedded"
    ],
    "Demo funcional": [
      "Working demo",
      "Demo funcional"
    ],
    "A planta rega a si mesma.": [
      "The plant waters itself.",
      "La planta se riega sola."
    ],
    "Projeto-modelo de automação com": [
      "Model automation project with",
      "Proyecto modelo de automatización con"
    ],
    ": um sensor capacitivo lê a umidade do solo, a placa decide e aciona uma bomba pelo relé — com média anti-ruído, histerese e trava de segurança. Abaixo, um": [
      ": a capacitive sensor reads the soil moisture, the board decides and drives a pump through the relay — with anti-noise averaging, hysteresis and a safety lock. Below, a",
      ": un sensor capacitivo lee la humedad del suelo, la placa decide y acciona una bomba mediante el relé, con promedio antirruido, histéresis y bloqueo de seguridad. Abajo, un"
    ],
    "simulador que roda a mesma lógica do sketch": [
      "simulator that runs the same logic as the sketch",
      "simulador que ejecuta la misma lógica del sketch"
    ],
    ", para você ver o sistema pensando sem precisar do hardware.": [
      ", so you can watch the system think without needing the hardware.",
      ", para que veas el sistema pensando sin necesidad del hardware."
    ],
    "Baixar o sketch de demonstração (.ino)": [
      "Download the demo sketch (.ino)",
      "Descargar el sketch de demostración (.ino)"
    ],
    "Ver o diagrama de ligação": [
      "View the wiring diagram",
      "Ver el diagrama de conexión"
    ],
    "O simulador.": [
      "The simulator.",
      "El simulador."
    ],
    "Arraste a umidade, mexa no limiar e observe: é o mesmo ciclo do código — medir, comparar com o limiar, ligar a bomba por tempo limitado e esperar a pausa de segurança. No modo automático, o solo seca sozinho com o tempo.": [
      "Drag the moisture, adjust the threshold and watch: it is the same cycle as the code — measure, compare with the threshold, run the pump for a limited time and wait for the safety pause. In automatic mode, the soil dries on its own over time.",
      "Arrastra la humedad, ajusta el umbral y observa: es el mismo ciclo del código: medir, comparar con el umbral, encender la bomba por un tiempo limitado y esperar la pausa de seguridad. En modo automático, el suelo se seca solo con el tiempo."
    ],
    "Umidade do solo (valor do sensor: alto = seco)": [
      "Soil moisture (sensor value: high = dry)",
      "Humedad del suelo (valor del sensor: alto = seco)"
    ],
    "Limiar de \"solo seco\" (LIMIAR_SECO)": [
      "\"Dry soil\" threshold (LIMIAR_SECO)",
      "Umbral de «suelo seco» (LIMIAR_SECO)"
    ],
    "Passagem do tempo": [
      "Passage of time",
      "Paso del tiempo"
    ],
    "Automática (o solo seca sozinho)": [
      "Automatic (the soil dries on its own)",
      "Automática (el suelo se seca solo)"
    ],
    "Manual (só pelo controle acima)": [
      "Manual (only via the control above)",
      "Manual (solo con el control de arriba)"
    ],
    "💧 Bomba: desligada": [
      "💧 Pump: off",
      "💧 Bomba: apagada"
    ],
    "💧 Bomba: LIGADA (regando)": [
      "💧 Pump: ON (watering)",
      "💧 Bomba: ENCENDIDA (regando)"
    ],
    "Solo: —": [
      "Soil: —",
      "Suelo: —"
    ],
    "Solo: seco": [
      "Soil: dry",
      "Suelo: seco"
    ],
    "Solo: úmido": [
      "Soil: moist",
      "Suelo: húmedo"
    ],
    "Solo: quase seco": [
      "Soil: almost dry",
      "Suelo: casi seco"
    ],
    "Registro do sistema": [
      "System log",
      "Registro del sistema"
    ],
    "O hardware do projeto-modelo.": [
      "The model project's hardware.",
      "El hardware del proyecto modelo."
    ],
    "Diagrama de ligação: ESP32 ligado ao sensor capacitivo, ao módulo relé e à mini bomba, com fonte de 5V": [
      "Wiring diagram: ESP32 connected to the capacitive sensor, the relay module and the mini pump, with a 5V power supply",
      "Diagrama de conexión: ESP32 conectado al sensor capacitivo, al módulo relé y a la mini bomba, con fuente de 5V"
    ],
    "Componente": [
      "Component",
      "Componente"
    ],
    "Função no sistema": [
      "Role in the system",
      "Función en el sistema"
    ],
    "Por que este": [
      "Why this one",
      "Por qué este"
    ],
    "Lê o sensor, roda a lógica e aciona o relé": [
      "Reads the sensor, runs the logic and drives the relay",
      "Lee el sensor, ejecuta la lógica y acciona el relé"
    ],
    "Barato, com Wi-Fi de reserva para a versão conectada e ADC de 12 bits": [
      "Cheap, with spare Wi-Fi for the connected version and a 12-bit ADC",
      "Barato, con Wi-Fi de reserva para la versión conectada y ADC de 12 bits"
    ],
    "Sensor capacitivo de umidade": [
      "Capacitive moisture sensor",
      "Sensor capacitivo de humedad"
    ],
    "Mede a umidade do solo sem contato elétrico com a terra": [
      "Measures soil moisture without electrical contact with the soil",
      "Mide la humedad del suelo sin contacto eléctrico con la tierra"
    ],
    "Não corrói como o sensor resistivo comum — dura anos enterrado": [
      "It doesn't corrode like the common resistive sensor — it lasts for years buried",
      "No se corroe como el sensor resistivo común: dura años enterrado"
    ],
    "Módulo relé 5V (1 canal)": [
      "5V relay module (1 channel)",
      "Módulo relé 5V (1 canal)"
    ],
    "Liga/desliga a bomba isolando a placa da carga": [
      "Turns the pump on/off while isolating the board from the load",
      "Enciende/apaga la bomba aislando la placa de la carga"
    ],
    "O ESP32 nunca encosta na corrente da bomba: segurança e vida útil": [
      "The ESP32 never touches the pump's current: safety and service life",
      "El ESP32 nunca toca la corriente de la bomba: seguridad y vida útil"
    ],
    "Mini bomba submersa 5–12V": [
      "Submersible mini pump 5–12V",
      "Mini bomba sumergible 5–12V"
    ],
    "Leva a água do reservatório até a planta": [
      "Carries water from the reservoir to the plant",
      "Lleva el agua del depósito hasta la planta"
    ],
    "Suficiente para vasos e canteiros pequenos; dimensiona-se por projeto": [
      "Enough for pots and small beds; sized per project",
      "Suficiente para macetas y canteros pequeños; se dimensiona por proyecto"
    ],
    "Fonte 5V + mangueira de silicone": [
      "5V power supply + silicone hose",
      "Fuente 5V + manguera de silicona"
    ],
    "Alimentação e caminho da água": [
      "Power supply and water path",
      "Alimentación y camino del agua"
    ],
    "Itens comuns, reposição fácil em qualquer loja de eletrônica": [
      "Common items, easy to replace at any electronics store",
      "Artículos comunes, reposición fácil en cualquier tienda de electrónica"
    ],
    "A lógica, em três regras.": [
      "The logic, in three rules.",
      "La lógica, en tres reglas."
    ],
    "1 · Medir sem ruído": [
      "1 · Measure without noise",
      "1 · Medir sin ruido"
    ],
    "Cada medição é a média de 10 leituras do sensor. Valor alto = solo seco; valor baixo = solo úmido (o sensor capacitivo trabalha \"ao contrário\" do que a intuição sugere — e o código deixa isso comentado).": [
      "Each measurement is the average of 10 sensor readings. High value = dry soil; low value = moist soil (the capacitive sensor works \"backwards\" compared to what intuition suggests — and the code says so in a comment).",
      "Cada medición es el promedio de 10 lecturas del sensor. Valor alto = suelo seco; valor bajo = suelo húmedo (el sensor capacitivo trabaja «al revés» de lo que sugiere la intuición, y el código lo deja comentado)."
    ],
    "2 · Decidir com histerese": [
      "2 · Decide with hysteresis",
      "2 · Decidir con histéresis"
    ],
    "A bomba liga ao cruzar o limiar de seco e só desliga no limiar de úmido, bem abaixo. Sem essa faixa morta, o sistema ficaria ligando e desligando a cada oscilação da leitura.": [
      "The pump turns on when it crosses the dry threshold and only turns off at the moist threshold, well below. Without that dead band, the system would switch on and off with every reading fluctuation.",
      "La bomba se enciende al cruzar el umbral de seco y solo se apaga en el umbral de húmedo, bien por debajo. Sin esa banda muerta, el sistema se encendería y apagaría con cada oscilación de la lectura."
    ],
    "3 · Segurança antes de tudo": [
      "3 · Safety first",
      "3 · Seguridad ante todo"
    ],
    "Tempo máximo de bomba por ciclo (8 s) e pausa mínima entre ciclos (30 s) ficam no bloco de configuração: mesmo se o sensor falhar, a bomba não inunda a planta nem queima por funcionamento contínuo.": [
      "Maximum pump time per cycle (8 s) and minimum pause between cycles (30 s) live in the configuration block: even if the sensor fails, the pump won't flood the plant or burn out from continuous operation.",
      "El tiempo máximo de bomba por ciclo (8 s) y la pausa mínima entre ciclos (30 s) están en el bloque de configuración: aunque el sensor falle, la bomba no inunda la planta ni se quema por funcionamiento continuo."
    ],
    "O que esta demo NÃO entrega (fica atrás do contrato):": [
      "What this demo does NOT include (it stays behind the contract):",
      "Lo que esta demo NO entrega (queda detrás del contrato):"
    ],
    "o firmware de produção para o seu hardware e o seu solo — calibração dos limiares com medições reais, conectividade (Wi-Fi/MQTT com alertas no celular), registro de dados, proteções elétricas do circuito final, montagem física e testes de bancada com a sua bomba. O sketch publicado é a versão de demonstração da lógica; o sistema instalado e calibrado na sua planta/estufa é o serviço.": [
      "the production firmware for your hardware and your soil — threshold calibration with real measurements, connectivity (Wi-Fi/MQTT with phone alerts), data logging, electrical protections for the final circuit, physical assembly and bench tests with your pump. The published sketch is the demo version of the logic; the system installed and calibrated on your plant/greenhouse is the service.",
      "el firmware de producción para tu hardware y tu suelo: calibración de los umbrales con mediciones reales, conectividad (Wi-Fi/MQTT con alertas en el celular), registro de datos, protecciones eléctricas del circuito final, montaje físico y pruebas de banco con tu bomba. El sketch publicado es la versión de demostración de la lógica; el sistema instalado y calibrado en tu planta/invernadero es el servicio."
    ],
    "Transparência:": [
      "Transparency:",
      "Transparencia:"
    ],
    "esta demonstração": [
      "this demonstration",
      "esta demostración"
    ],
    "não foi testada em bancada": [
      "has not been bench-tested",
      "no fue probada en banco"
    ],
    "— não há hardware neste ambiente. O sketch segue a API padrão do ESP32/Arduino (analogRead, digitalWrite, millis) e o simulador acima reproduz fielmente a lógica escrita nele, mas a prova física faz parte da entrega de um projeto real.": [
      "— there is no hardware in this environment. The sketch follows the standard ESP32/Arduino API (analogRead, digitalWrite, millis) and the simulator above faithfully reproduces the logic written in it, but the physical proof is part of delivering a real project.",
      "— no hay hardware en este entorno. El sketch sigue la API estándar de ESP32/Arduino (analogRead, digitalWrite, millis) y el simulador de arriba reproduce fielmente la lógica escrita en él, pero la prueba física forma parte de la entrega de un proyecto real."
    ],
    "Demonstração de projeto de eletrônica/embedded — GC Solutions. Projeto-modelo genérico, sem cliente real envolvido.": [
      "Electronics/embedded project demonstration — GC Solutions. Generic model project, with no real client involved.",
      "Demostración de proyecto de electrónica/embedded — GC Solutions. Proyecto modelo genérico, sin cliente real involucrado."
    ],
    "← Voltar ao portfólio": [
      "← Back to the portfolio",
      "← Volver al portafolio"
    ]
  },
  rules: [
    [
      "^valor atual: ([\\d.,]+)$",
      "",
      "current value: $1",
      "valor actual: $1"
    ],
    [
      "^regar quando passar de ([\\d.,]+)$",
      "",
      "water when it goes above $1",
      "regar cuando supere $1"
    ],
    [
      "^Ciclos de rega: (\\d+)$",
      "",
      "Watering cycles: $1",
      "Ciclos de riego: $1"
    ],
    [
      "Sistema iniciado — mesma lógica do sketch de demonstração\\.",
      "g",
      "System started — same logic as the demo sketch.",
      "Sistema iniciado: misma lógica del sketch de demostración."
    ],
    [
      "Bomba DESLIGADA — solo úmido o suficiente\\.",
      "g",
      "Pump OFF — soil moist enough.",
      "Bomba APAGADA: suelo húmedo suficiente."
    ],
    [
      "Bomba DESLIGADA — tempo máximo do ciclo \\(segurança\\)\\.",
      "g",
      "Pump OFF — maximum cycle time (safety).",
      "Bomba APAGADA: tiempo máximo del ciclo (seguridad)."
    ],
    [
      "Solo seco detectado \\((\\d+) ≥ (\\d+)\\) — bomba LIGADA\\.",
      "g",
      "Dry soil detected ($1 ≥ $2) — pump ON.",
      "Suelo seco detectado ($1 ≥ $2): bomba ENCENDIDA."
    ]
  ]
});
