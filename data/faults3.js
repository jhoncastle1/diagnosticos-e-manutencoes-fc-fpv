/* Dados de diagnóstico — Manual de Bancada FC FPV · REV 4.0
   Parte 3 da biblioteca de falhas: f19 a f26.
   Não editar à mão sem necessidade. Estrutura: ver docs/ESTRUTURA-DE-DADOS.md */
var FAULTS3 = [
  {
    "id": "f19",
    "cat": "usb",
    "sev": "high",
    "marca": "universal",
    "titulo": "PC não reconhece a FC / porta intermitente",
    "resumo": "Cabo, driver, conector ou TVS de ESD",
    "freq": "MUITO COMUM",
    "sintomas": [
      "Nada aparece no PC",
      "Aparece dispositivo desconhecido",
      "Porta aparece e desaparece",
      "Funciona em certa posição do cabo"
    ],
    "causas": [
      "Cabo somente carga, sem D+ e D−",
      "Driver DFU ou VCP ausente no PC",
      "Conector USB-C com solda fria (causa mais comum em quemop)",
      "TVS de ESD de D+/D− em curto",
      "Resistores série de D+/D− abertos",
      "Pinos do conector dobrados ou oxidados"
    ],
    "medir": [
      "Continuidade do conector: VBUS, D+, D−, GND",
      "TVS de D+/D− em modo diodo: 0,3–0,7 V direto, ∞ inverso",
      "Resistores série em ohm: devem medir o valor marcado"
    ],
    "passos": [
      "Troque cabo e porta. Use USB2 traseira, sem hub. Teste três cabos diferentes.",
      "Instale os drivers de DFU e VCP do fabricante do MCU e reinicie o PC.",
      "Verifique no Gerenciador de Dispositivos se aparece algo. Dispositivo desconhecido significa que o conector funciona mas o enumeration não completou.",
      "Meça continuidade do conector USB até o pad correspondente. Conector USB-C é o componente que mais solta em uso.",
      "Teste os TVS de D+/D− em modo diodo. Em curto, o PC vê a porta em curto.",
      "Se o cabo funciona em uma posição e falha em outra, é solda fria no conector: reflua o conector inteiro com fluxo."
    ],
    "solucao": "Reflow ou substituição do conector USB-C, substituição dos TVS em curto. É um reparo barato que resolve muito USB morto. Instalar o driver correto resolve a outra parcela.",
    "dica": "Teste com três cabos, duas portas e um segundo computador antes de abrir a placa. Isso elimina a maioria dos falsos positivos em cinco minutos."
  },
  {
    "id": "f20",
    "cat": "usb",
    "sev": "med",
    "marca": "universal",
    "titulo": "Falha ao gravar firmware / DFU travado",
    "resumo": "Erro no flash ou placa em DFU permanente",
    "freq": "COMUM",
    "sintomas": [
      "Gravação falha sempre no mesmo ponto",
      "Placa presa em DFU",
      "Firmware grava mas não roda",
      "Erro de verificação após flash"
    ],
    "causas": [
      "Flash externa com setor defeituoso",
      "BOOT0 preso em 3,3 V por ponte de solda ou botão travado",
      "Alvo de firmware errado para o MCU da placa",
      "MCU remarcado em clones"
    ],
    "medir": [
      "Continuidade de BOOT0: verificar se está preso em 3,3 V",
      "Leitura de board_info no Configurator para confirmar o MCU"
    ],
    "passos": [
      "Entre em DFU manualmente com BOOT0 mais reset, em vez de confiar no DFU automático.",
      "Se a gravação falha sempre no mesmo setor, apague o blackbox e tente novamente.",
      "Se o MCU está preso em DFU, verifique se BOOT0 está soldado em 3,3 V.",
      "Confirme o alvo do firmware (F405, F722, H743, AT32) antes de gravar.",
      "Verifique se a placa é clone com MCU remarcado, comparando board_info com o esperado.",
      "Depois de gravar, faça defaults e recarregue o diff salvo."
    ],
    "solucao": "Correção de BOOT0, alvo de firmware correto e substituição da flash quando há setor defeituoso. Em clones com MCU remarcado, o reparo não é economicamente viável.",
    "dica": "Sempre salve o diff antes de gravar. Metade dos problemas pós-gravação é configuração perdida, não firmware errado."
  },
  {
    "id": "f21",
    "cat": "osd",
    "sev": "med",
    "marca": "universal",
    "titulo": "Sem OSD / texto corrompido / quadrado preto",
    "resumo": "Chip OSD analógico ou caminho de vídeo",
    "freq": "COMUM",
    "sintomas": [
      "Imagem limpa sem nenhum texto",
      "Quadrado preto fixo na tela",
      "Texto corrompido ou piscando",
      "Tensão errada no OSD"
    ],
    "causas": [
      "Chip OSD sem alimentação",
      "Trilhas de vídeo rompidas",
      "MSP DisplayPort mal mapeado no sistema digital",
      "Chip OSD morto",
      "Firmware de OSD incompatível com o VTX digital"
    ],
    "medir": [
      "Alimentação do chip OSD: 5 V ou 3,3 V conforme a placa",
      "Continuidade de câmera até OSD e de OSD até VTX"
    ],
    "passos": [
      "Confirme no Configurator se o OSD está habilitado e o chip é reconhecido.",
      "Quadrado preto fixo costuma indicar chip vivo mas sem sincronismo, ou câmera desconectada. Verifique a fonte de vídeo primeiro.",
      "Meça a alimentação do chip OSD.",
      "Meça continuidade das trilhas de vídeo: câmera, entrada do OSD, saída, VTX.",
      "No sistema digital, o OSD vai por MSP DisplayPort: revise UART e versão de firmware.",
      "Confirme que a versão do VTX é compatível com a da FC."
    ],
    "solucao": "Substituição do chip OSD com ar quente quando analógico e morto. No digital, atualize FC e VTX para versões compatíveis. Ground loop exige ponto único de GND.",
    "dica": "Antes de condenar o chip, teste com outra câmera. Fonte de vídeo defeituosa produz quadrado preto idêntico a chip morto."
  },
  {
    "id": "f22",
    "cat": "osd",
    "sev": "med",
    "marca": "universal",
    "titulo": "Vídeo com chiado, listras ou instabilidade",
    "resumo": "Interferência elétrica na imagem",
    "freq": "COMUM",
    "sintomas": [
      "Listras horizontais na imagem",
      "Chiado que aumenta com o throttle",
      "Imagem escurece em aceleração",
      "Perda de sincronismo em picos"
    ],
    "causas": [
      "Ground loop entre câmera, FC e VTX",
      "Ripple alto no trilho de 5 V",
      "Cabos de vídeo próximos dos cabos de motor",
      "Filtro LC com capacitor seco"
    ],
    "medir": [
      "Ripple no trilho de 5 V com osciloscópio",
      "Continuidade dos pontos de GND de câmera e VTX"
    ],
    "passos": [
      "Aterre câmera e VTX no mesmo ponto de GND da FC, nunca em pontos separados.",
      "Meça o ripple do trilho de 5 V. Ripple alto produz listras.",
      "Separe fisicamente os cabos de vídeo dos cabos de motor.",
      "Verifique o filtro LC de entrada e o capacitor de desacoplamento.",
      "Confirme a blindagem dos cabos de vídeo."
    ],
    "solucao": "Ponto único de GND, capacitor adicional e correção do filtro LC de entrada. Ruído que piora com throttle é sempre alimentação, não OSD.",
    "dica": "Se o ruído aumenta proporcionalmente ao throttle, o problema é ripple no trilho ou ground loop — não o chip OSD nem o VTX."
  },
  {
    "id": "f23",
    "cat": "rx",
    "sev": "high",
    "marca": "universal",
    "titulo": "Sem link / failsafe no ar / alcance curto",
    "resumo": "Receptor não conecta ao rádio",
    "freq": "MUITO COMUM",
    "sintomas": [
      "RX não conecta ao rádio",
      "Failsafe a poucos metros",
      "RSSI ou LQ baixos",
      "Link cai em manobras"
    ],
    "causas": [
      "Mapeamento de UART ou protocolo errados",
      "Alimentação do RX caindo em carga",
      "Antena com curto, desconectada ou danificada",
      "Firmware de TX e RX incompatíveis",
      "Interferência do VTX próximo ao RX"
    ],
    "medir": [
      "Tensão de alimentação do RX durante a operação",
      "Continuidade do conector U.FL/IPEX e ausência de curto entre centro e malha",
      "RSSI e LQ no OSD durante o voo"
    ],
    "passos": [
      "Confirme o mapeamento e o protocolo Serial RX correto.",
      "Meça a alimentação do RX durante a operação. Picos podem derrubar o trilho e causar failsafe.",
      "Meça o TX e o RX do receptor. Pino preso impede a comunicação.",
      "Atualize TX e RX para a mesma versão maior. Incompatibilidade impede bind.",
      "Inspecione a antena: conector, continuidade e ausência de curto entre pino central e malha.",
      "Afaste o RX do VTX fisicamente."
    ],
    "solucao": "Correção de mapeamento, alimentação do RX estabilizada, antena boa e firmware pareado. Antena com curto derruba o alcance drasticamente e é fácil de medir.",
    "dica": "Meça a alimentação do RX com o drone em operação, não parado. O brown-out do RX só aparece sob carga e produz failsafe idêntico a problema de rádio."
  },
  {
    "id": "f24",
    "cat": "rx",
    "sev": "high",
    "marca": "spi-integrado",
    "titulo": "RX SPI integrado sem link",
    "resumo": "Chip de RF embutido na FC não funciona",
    "freq": "COMUM",
    "sintomas": [
      "Sem link com RX integrado",
      "Alcance muito curto",
      "Bind falha sempre",
      "Link funciona só de perto"
    ],
    "causas": [
      "Recurso SPI_RX_CS conflitando com outro periférico",
      "Alimentação do chip de RF ausente ou baixa",
      "Chip de RF morto por ESD",
      "Antena desconectada com a placa ligada",
      "Barramento SPI compartilhado com IMU ou flash"
    ],
    "medir": [
      "3,3 V no chip de RF e nível do pino CS",
      "Continuidade e ausência de curto na antena"
    ],
    "passos": [
      "Verifique na config da placa qual recurso SPI o RX usa e se não conflita com IMU ou flash.",
      "Meça a alimentação do chip de RF e o nível do pino CS.",
      "Inspecione a antena: curto derruba o alcance.",
      "Verifique se a antena foi desconectada com a placa ligada em algum momento — isso mata o chip de RF.",
      "Se tudo estiver correto, o chip de RF está morto."
    ],
    "solucao": "Correção do mapeamento SPI e da antena. Substituição do chip de RF exige ar quente e experiência, e nem sempre é economicamente viável.",
    "dica": "Conflito de SPI_RX_CS é o suspeito principal quando o link funciona de perto e cai longe. É configuração, não chip morto."
  },
  {
    "id": "f25",
    "cat": "sensores",
    "sev": "med",
    "marca": "universal",
    "titulo": "Barômetro não detectado / altitude travada",
    "resumo": "Altitude congela ou varia absurdamente",
    "freq": "COMUM",
    "sintomas": [
      "Altitude travada",
      "Variômetro morto",
      "Altitude com desvio grande",
      "Barômetro não aparece na lista de sensores"
    ],
    "causas": [
      "Furo de ventilação entupido por espuma, cola ou tinta (causa nº 1)",
      "Solda fria nos pinos do sensor",
      "Barramento I²C compartilhado com bússola em curto",
      "Pull-ups de I²C abertos",
      "Chip morto"
    ],
    "medir": [
      "3,3 V em VDD e a tensão de VDDIO específica do chip",
      "Continuidade dos pinos I²C ou SPI do sensor",
      "Pull-ups: 2,2 kΩ a 4,7 kΩ entre SCL/SDA e 3,3 V"
    ],
    "passos": [
      "Verifique o furo de ventilação. Espuma, cola ou tinta bloqueando é causa clássica em FC nova.",
      "Limpe com ar comprimido seco, nunca com objeto pontiagudo.",
      "Reflua os pinos do sensor com fluxo.",
      "Meça a alimentação do sensor.",
      "Se a bússola está no mesmo barramento, desconecte e teste isolado.",
      "Meça os pull-ups de I²C. Abertos, o barramento fica morto."
    ],
    "solucao": "Limpeza do furo, reflow dos pinos e substituição do sensor quando morto. Substituição em LGA é factível com ar quente.",
    "dica": "Barômetro e bússola frequentemente compartilham o barramento I²C. Se um entra em curto, derruba o outro — desconfie disso antes de condenar dois chips."
  },
  {
    "id": "f26",
    "cat": "sensores",
    "sev": "med",
    "marca": "universal",
    "titulo": "GPS sem fix / fix instável",
    "resumo": "Não é componente da FC, mas depende dela",
    "freq": "COMUM",
    "sintomas": [
      "Nunca pega fix",
      "Fix demora muito",
      "Perde fix em voo",
      "Poucos satélites visíveis"
    ],
    "causas": [
      "Alimentação insuficiente no cold start",
      "UART ou protocolo errados",
      "Antena cerâmica com GND descolado após queda",
      "Interferência do VTX ou da câmera",
      "Bateria de backup do GPS morta"
    ],
    "medir": [
      "Tensão no conector do GPS durante o cold start, não parado",
      "Continuidade do GND da antena cerâmica"
    ],
    "passos": [
      "Meça a tensão no conector do GPS durante o cold start. O GPS consome corrente alta na partida.",
      "Confirme a UART e o protocolo (UBLOX no baud correto ou auto).",
      "Inspecione a antena cerâmica: GND descolado após queda é muito comum e fácil de ressolda.",
      "Afaste fisicamente o GPS do VTX e da câmera.",
      "Verifique a bateria ou supercap de backup, que guarda o almanaque."
    ],
    "solucao": "Alimentação estável, UART e protocolo corretos, antena ressoldada ou trocada e posicionamento afastado do VTX. Cold start sempre será lento com backup morto.",
    "dica": "Meça a alimentação do GPS durante o cold start, não parado. A queda de tensão só aparece no pico de aquisição e causa fix intermitente difícil de explicar."
  }
];
