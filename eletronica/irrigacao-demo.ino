/* =====================================================================
   IRRIGAÇÃO AUTOMÁTICA POR UMIDADE DO SOLO — sketch de DEMONSTRAÇÃO
   Placa: ESP32 (DevKit) · Sensor capacitivo de umidade · Relé 5V · Mini bomba

   ⚠ VERSÃO DE DEMONSTRAÇÃO: prova a lógica de controle (leitura →
   decisão → acionamento → segurança) com o hardware-modelo abaixo.
   O firmware de PRODUÇÃO — calibração para o solo e a bomba reais do
   cliente, conectividade (Wi-Fi/MQTT), proteções e registro de dados —
   é desenvolvido na contratação e NÃO faz parte desta demo.

   ★ BLOCO DE CONFIGURAÇÃO: todos os parâmetros ajustáveis ficam aqui.
   ===================================================================== */

// ---------- CONFIGURAÇÃO (edite só aqui) ----------
#define PINO_SENSOR        34     // ADC do sensor capacitivo de umidade
#define PINO_RELE          26     // relé que liga a bomba
#define PINO_LED           2      // LED de status (da própria placa)
#define LIMIAR_SECO        1800   // leitura acima disto = solo seco (rega)
#define LIMIAR_MOLHADO     1200   // leitura abaixo disto = solo úmido (para)
#define TEMPO_BOMBA_MS     8000   // tempo máximo de bomba por ciclo (8 s)
#define ESPERA_CICLO_MS    30000  // pausa mínima entre ciclos (30 s)
#define LEITURAS_MEDIA     10     // leituras por medição (média anti-ruído)
#define INTERVALO_LEITURA  2000   // ms entre medições
// Sensor capacitivo: valor ALTO = seco, valor BAIXO = molhado (invertido
// em relação a sensores resistivos). Calibrar com o solo real no projeto.

// ---------- Estado ----------
unsigned long ultimaMedicao = 0;
unsigned long ultimoCiclo = 0;
bool bombaLigada = false;
unsigned long bombaLigouEm = 0;

int lerUmidade() {
  long soma = 0;
  for (int i = 0; i < LEITURAS_MEDIA; i++) {
    soma += analogRead(PINO_SENSOR);
    delay(10);
  }
  return (int)(soma / LEITURAS_MEDIA);
}

void ligarBomba() {
  digitalWrite(PINO_RELE, HIGH);   // ajustar se o relé for ativo em LOW
  digitalWrite(PINO_LED, HIGH);
  bombaLigada = true;
  bombaLigouEm = millis();
  Serial.println("[ACAO] Bomba LIGADA");
}

void desligarBomba(const char* motivo) {
  digitalWrite(PINO_RELE, LOW);
  digitalWrite(PINO_LED, LOW);
  bombaLigada = false;
  ultimoCiclo = millis();
  Serial.print("[ACAO] Bomba DESLIGADA — ");
  Serial.println(motivo);
}

void setup() {
  Serial.begin(115200);
  pinMode(PINO_RELE, OUTPUT);
  pinMode(PINO_LED, OUTPUT);
  digitalWrite(PINO_RELE, LOW);    // bomba sempre começa desligada
  analogReadResolution(12);        // ESP32: ADC de 12 bits (0–4095)
  Serial.println("Irrigacao automatica — demo iniciada");
}

void loop() {
  unsigned long agora = millis();

  // Segurança: bomba nunca passa do tempo máximo por ciclo
  if (bombaLigada && (agora - bombaLigouEm >= TEMPO_BOMBA_MS)) {
    desligarBomba("tempo maximo do ciclo atingido");
  }

  // Medição periódica
  if (agora - ultimaMedicao >= INTERVALO_LEITURA) {
    ultimaMedicao = agora;
    int umidade = lerUmidade();
    Serial.print("[LEITURA] valor bruto do sensor: ");
    Serial.println(umidade);

    if (!bombaLigada && umidade >= LIMIAR_SECO && (agora - ultimoCiclo >= ESPERA_CICLO_MS)) {
      ligarBomba();                // solo seco e pausa respeitada → rega
    }
    if (bombaLigada && umidade <= LIMIAR_MOLHADO) {
      desligarBomba("solo umido o suficiente");
    }
  }
}
