/* Dados de diagnóstico — Manual de Bancada FC FPV · REV 4.0
   Parte 2 da biblioteca de falhas: f10 a f18.
   Não editar à mão sem necessidade. Estrutura: ver docs/ESTRUTURA-DE-DADOS.md */
var FAULTS2 = [
  {
    "id": "f10",
    "cat": "imu",
    "sev": "crit",
    "marca": "universal",
    "titulo": "Gyro not found / IMU não detectado",
    "resumo": "Firmware sobe mas não enxerga o giroscópio",
    "freq": "MUITO COMUM",
    "sintomas": [
      "Mensagem gyro not found no Configurator",
      "Drone não arma por falta de sensor",
      "Às vezes detecta e perde durante a sessão"
    ],
    "causas": [
      "Alimentação do IMU ausente ou baixa",
      "Solda fria em pino do barramento SPI",
      "CS preso em GND",
      "IMU morto por ESD ou queda",
      "Conflito de barramento SPI com a flash"
    ],
    "medir": [
      "3,3 V em VDD e VDDIO do IMU (alguns chips usam 1,8 V no VDDIO — verifique o esquema)",
      "Continuidade de SCLK, MISO, MOSI e CS entre IMU e MCU: 200 Ω a 5 kΩ",
      "Resistência do CS contra GND: preso em GND é defeito"
    ],
    "passos": [
      "Confirme a alimentação: 3,3 V em VDD e VDDIO. Sem alimentação, nada mais importa.",
      "Meça continuidade de cada linha SPI entre o IMU e o pino correspondente do MCU.",
      "Meça o CS contra GND. Preso em GND, o chip nunca é selecionado corretamente.",
      "Verifique se a placa tem gyro secundário não monitorado e ajuste gyro_to_use.",
      "Verifique se a flash divide o mesmo barramento SPI: se ela trava, o barramento trava junto e o gyro perde leitura.",
      "Se tudo estiver correto, o IMU está morto."
    ],
    "solucao": "Reflow dos pinos SPI, que resolve a maioria dos casos de gyro not found. Substituição do IMU com ar quente e alinhamento do ponto de referência quando o chip está morto. Depois da troca, recalibre o acelerômetro e confirme a orientação da placa antes de voar.",
    "dica": "Antes de trocar o IMU, reflua os pinos dele e do MCU e teste. Solda fria em pino SPI é a causa real na maioria dos gyro not found que chegam ao balcão."
  },
  {
    "id": "f11",
    "cat": "imu",
    "sev": "high",
    "marca": "universal",
    "titulo": "Drift de gyro / drone voa torto",
    "resumo": "Quad sobe desviando de forma previsível",
    "freq": "COMUM",
    "sintomas": [
      "Deriva sempre para o mesmo lado",
      "Precisa de trim constante no rádio",
      "Hover instável mesmo sem vento",
      "Piora com o tempo de voo"
    ],
    "causas": [
      "Calibração de acelerômetro inválida",
      "Soft-mount comprimido, ausente ou mal instalado",
      "Vibração excessiva chegando ao IMU",
      "IMU alterado termicamente por reflow anterior",
      "Board alignment incorreto"
    ],
    "medir": [
      "Magnitude de ruído de gyro no blackbox, comparada com um voo de referência",
      "Inspeção do soft-mount e do aperto dos parafusos do IMU"
    ],
    "passos": [
      "Recalibre o acelerômetro em superfície nivelada e sem vibração. Mesa torta é erro garantido.",
      "Refaça o board alignment e confirme a orientação física da placa.",
      "Verifique o soft-mount: o IMU não pode encostar no frame nem estar apertado com força.",
      "Analise o blackbox. Ruído alto exige tratar a vibração antes de mexer em PID.",
      "Balanceie hélices, revise rolamentos e aperte os parafusos estruturais."
    ],
    "solucao": "Recalibração e correção do soft-mount resolvem a maioria. Se o drift persistir com mecânica perfeita e calibração válida, substitua o IMU — o chip perdeu linearidade.",
    "dica": "Se o drone deriva sempre para o mesmo lado de forma consistente, o board alignment é o suspeito principal, não o IMU. Erro de orientação produz exatamente esse sintoma."
  },
  {
    "id": "f12",
    "cat": "imu",
    "sev": "high",
    "marca": "universal",
    "titulo": "Desarme em pleno voo / runaway",
    "resumo": "Failsafe ou disarm no ar sem motivo aparente",
    "freq": "COMUM",
    "sintomas": [
      "Desarma em pleno voo",
      "Quad sacode e cai",
      "Perde controle em manobra",
      "Failsafe sem perda de link"
    ],
    "causas": [
      "Vibração com filtros inadequados, saturando o gyro",
      "Ripple no trilho de 3,3 V alimentando o VDDIO do IMU",
      "Barramento SPI travado pela flash",
      "Brown-out do receptor por alimentação fraca"
    ],
    "medir": [
      "Ripple no VDDIO do IMU com osciloscópio",
      "Tensão do trilho do receptor durante operação em carga",
      "Magnitude de ruído de gyro no blackbox"
    ],
    "passos": [
      "Se desarma em throttle alto, é alimentação. Meça os trilhos em carga.",
      "Se desarma em manobras, é vibração e filtro. Analise o blackbox antes de qualquer troca de peça.",
      "Se desarma aleatoriamente com o quad parado, é barramento. Reflua os pinos SPI.",
      "Verifique a alimentação do receptor: brown-out do RX produz failsafe idêntico a problema de sensor.",
      "Confirme que os filtros estão adequados ao frame e à vibração medida."
    ],
    "solucao": "Trate a causa raiz conforme o padrão identificado: alimentação, vibração/filtro ou barramento SPI. Cada padrão tem um reparo diferente.",
    "dica": "O blackbox é obrigatório aqui. Sem ele você troca IMU, capacitor e receptor por tentativa. Com ele, o padrão de ruído aponta o culpado na primeira análise."
  },
  {
    "id": "f13",
    "cat": "motor",
    "sev": "crit",
    "marca": "universal",
    "titulo": "Motor não gira / gira fraco / esquenta",
    "resumo": "Sem resposta ao motor_test em um ou mais motores",
    "freq": "MUITO COMUM",
    "sintomas": [
      "Motor mudo ao motor_test",
      "Motor gira tremido ou em velocidade errada",
      "Motor esquenta com pouco uso",
      "Um motor responde e os outros não"
    ],
    "causas": [
      "Motor queimado (enrolamento aberto ou em curto)",
      "MOSFET do ESC em curto ou aberto",
      "Sinal de motor ausente na FC (pino danificado)",
      "Protocolo DShot incompatível com o ESC",
      "Trilha de sinal entre FC e ESC rompida"
    ],
    "medir": [
      "Fase-fase do motor: 0,05 a 0,5 Ω, iguais entre si (±5%)",
      "Fase-GND: não deve haver continuidade direta",
      "Pulso DShot na pad do motor com osciloscópio",
      "Continuidade da trilha de sinal entre FC e ESC"
    ],
    "passos": [
      "Faça o TESTE CRUZADO: motor suspeito em outra saída do ESC e motor bom na saída suspeita. Este único teste separa motor, ESC e FC.",
      "Meça a continuidade dos enrolamentos. Diferença acima de 30% entre pares ou aberto significa motor queimado.",
      "Meça cada fase contra a carcaça do motor: continuidade significa isolação rompida.",
      "Com osciloscópio, verifique o pulso DShot na pad. Sem pulso, o defeito está na FC ou no pino.",
      "Verifique continuidade das trilhas de sinal entre FC e ESC, especialmente em stacks com conector.",
      "Confirme que FC e ESC usam o mesmo protocolo e a mesma taxa bidirecional."
    ],
    "solucao": "Troca do motor ou reparo do ESC conforme o resultado do teste cruzado. Ajuste de protocolo quando o problema é de configuração. MOSFET do ESC substituível com ar quente e peça equivalente.",
    "dica": "O teste cruzado é o teste mais importante desta seção. Sem ele você troca peça por tentativa e pode trocar o motor quando o problema é o MOSFET."
  },
  {
    "id": "f14",
    "cat": "motor",
    "sev": "crit",
    "marca": "universal",
    "titulo": "Fumaça ou cheiro de queimado ao armar",
    "resumo": "Sinal de ESC ou motor em curto",
    "freq": "COMUM",
    "sintomas": [
      "Fumaça ao armar",
      "Cheiro forte de queimado",
      "Consumo alto imediato",
      "Aquecimento rápido no ESC"
    ],
    "causas": [
      "MOSFET em curto (as vezes em cascata, dois MOSFETs do mesmo canal)",
      "Motor com isolação rompida",
      "Motor travado mecanicamente, puxando corrente legítima alta",
      "Hélice presa ou objeto na campânula"
    ],
    "medir": [
      "Cada fase contra GND e contra as outras fases",
      "VBAT↔GND no ESC",
      "Consumo com fonte limitada a 200 mA e ESC parado"
    ],
    "passos": [
      "Desconecte a bateria imediatamente. Não tente novamente para ver de onde vem — você queima trilhas e o MCU silenciosamente.",
      "Meça cada fase contra GND e contra as outras fases.",
      "Meça VBAT↔GND no ESC. Curto indica MOSFET em curto.",
      "Inspecione os MOSFETs com lupa: trinca, ponto marrom ou solder ball.",
      "Confirme que a hélice não toca nada e que o motor não está travado mecanicamente.",
      "Teste com fonte limitada a 200 mA. Consumo anormal com ESC parado confirma o curto."
    ],
    "solucao": "Substituição do MOSFET com ar quente e peça de mesma especificação e package, ou substituição do ESC inteiro. Após o reparo, teste SEMPRE com corrente limitada e sem hélice.",
    "dica": "Se dois MOSFETs estão em curto no mesmo canal, troque o par. Trocar apenas um deixa o canal desequilibrado e a falha volta no primeiro voo."
  },
  {
    "id": "f15",
    "cat": "motor",
    "sev": "high",
    "marca": "universal",
    "titulo": "ESC dessincroniza em throttle alto",
    "resumo": "Motor engasga e cai com aceleração forte",
    "freq": "COMUM",
    "sintomas": [
      "Motor engasga em aceleração forte",
      "Perda de motor em manobra brusca",
      "Comportamento piora com bateria descarregada",
      "Funciona bem em bancada"
    ],
    "causas": [
      "Timing e curva de motor inadequados para KV e polos",
      "Limite de corrente configurado baixo no ESC",
      "Bateria velha, desbalanceada ou com C-rate insuficiente",
      "Capacitor de entrada fraco, com ripple excessivo",
      "Cabos de motor longos ou com solda fria"
    ],
    "medir": [
      "VBAT durante o throttle: queda abaixo de 1 V é aceitável, acima disso condena a bateria",
      "Ripple no trilho do ESC com osciloscópio",
      "Resistência dos cabos de motor ponta a ponta"
    ],
    "passos": [
      "Meça VBAT durante o throttle. Queda acima de 1 V indica bateria ruim ou cabo inadequado.",
      "Revise timing e curva de motor conforme KV e número de polos.",
      "Ative demag compensation se a dessincronização ocorre em transições rápidas.",
      "Substitua o capacitor de entrada se estiver degradado.",
      "Revise cabos e soldas entre ESC e motor, procurando cold joint.",
      "Teste com bateria nova e C-rate alto para descartar a bateria."
    ],
    "solucao": "Ajuste de firmware resolve a maioria dos casos — timing, curva e demag. Quando não, capacitor de entrada novo e bateria em bom estado. Não é falha de hardware necessariamente.",
    "dica": "Antes de mexer em firmware, teste com uma bateria comprovadamente boa. Bateria cansada produz dessincronização idêntica a problema de configuração."
  },
  {
    "id": "f16",
    "cat": "motor",
    "sev": "med",
    "marca": "universal",
    "titulo": "Direção de giro errada / motor invertido",
    "resumo": "Quad não arma ou capota na decolagem",
    "freq": "COMUM",
    "sintomas": [
      "Capota imediatamente na decolagem",
      "Verificação pré-voo falha",
      "Quad não sai do chão"
    ],
    "causas": [
      "Mapeamento de motor ou direção incorretos no firmware",
      "Ordem de quadrantes trocada",
      "Dois fios do motor invertidos incorretamente"
    ],
    "medir": [
      "Teste individual de cada motor no motor_test, observando direção e posição física"
    ],
    "passos": [
      "Teste cada motor individualmente e anote posição e direção de giro.",
      "Inverta no firmware (reverse por motor) ou inverta dois fios do motor — nunca os três.",
      "Confirme a ordem dos quadrantes conforme o layout da placa.",
      "Confirme a direção do protocolo (Props Out versus Props In).",
      "Se um motor responde e outro não, revise o mapeamento de resources no firmware."
    ],
    "solucao": "Correção de mapeamento e direção no firmware ou na fiação. É a causa mais comum de capotagem na decolagem e a mais fácil de corrigir.",
    "dica": "Anote num papel a posição e a direção de cada motor no teste. Trabalhar de memória com quatro motores é como se erra o mapeamento."
  },
  {
    "id": "f17",
    "cat": "uart",
    "sev": "high",
    "marca": "universal",
    "titulo": "Periférico não aparece no Configurator",
    "resumo": "GPS, RX, VTX ou ESC serial invisível",
    "freq": "MUITO COMUM",
    "sintomas": [
      "GPS sem dados",
      "RX sem link",
      "VTX não responde a comandos",
      "ESC sem telemetria"
    ],
    "causas": [
      "UART não habilitada ou com protocolo errado",
      "UART usando duas funções simultaneamente",
      "Pino TX/RX danificado por ESD ou solda",
      "Pad descolado por uso",
      "TX e RX invertidos na ligação"
    ],
    "medir": [
      "Tensão do pino TX/RX ocioso: 3,3 V (idle alto)",
      "Resistência do pino contra GND e contra 3,3 V",
      "Continuidade do pad até o pino do MCU"
    ],
    "passos": [
      "Confirme em Ports se a UART está habilitada com o protocolo correto.",
      "Garanta que nenhuma UART está sendo usada duas vezes, incluindo VCP e telemetria de ESC.",
      "Meça a tensão do pino ocioso. O esperado é 3,3 V — nível baixo fixo indica estágio de saída queimado.",
      "Meça continuidade do pad ao MCU. Pad parcialmente descolado dá contato intermitente.",
      "Confirme TX de um lado ligado ao RX do outro.",
      "Confirme a alimentação do periférico: GPS e RX exigem corrente suficiente."
    ],
    "solucao": "Correção de mapeamento e protocolo. Para pino danificado, remapeie para outra UART disponível ou repare o pad com jumper 30 AWG.",
    "dica": "Meça o pino ocioso antes de suspeitar do periférico. Pino em 0 V fixo condena o pino da FC, não o GPS — e essa distinção economiza uma compra errada."
  },
  {
    "id": "f18",
    "cat": "uart",
    "sev": "med",
    "marca": "universal",
    "titulo": "Sinal invertido ou protocolo incompatível",
    "resumo": "Periférico reconhecido mas não funciona",
    "freq": "COMUM",
    "sintomas": [
      "RX reconhecido mas sem dados",
      "VTX não salva canal",
      "Telemetria ausente"
    ],
    "causas": [
      "SBUS invertido por padrão",
      "F.Port, F.Port2, ELRS e CRSF não invertidos por padrão",
      "SmartAudio versus Tramp com padrão de sinal diferente"
    ],
    "medir": [
      "Tensão e forma de onda no pino de sinal do periférico com osciloscópio"
    ],
    "passos": [
      "Para SBUS, use habilitação de inversão ou o pad dedicado.",
      "Para F.Port, F.Port2, ELRS e CRSF, não use inversão por padrão.",
      "Confirme a versão do VTX para escolher entre SmartAudio e Tramp.",
      "Se o VTX não salva o canal, teste o pino de controle da UART antes de condenar o VTX.",
      "Verifique a versão de firmware da FC contra a do periférico."
    ],
    "solucao": "Ajuste de inversão e de protocolo conforme o periférico e a versão de firmware. Problema de configuração, não de hardware.",
    "dica": "Antes de trocar o receptor, confirme se o protocolo configurado é o mesmo do RX. Mais da metade dos RX mortos que chegam ao balcão são configuração."
  }
];
