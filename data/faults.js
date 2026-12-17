/* Dados de diagnóstico — Manual de Bancada FC FPV · REV 4.0
   Gerado a partir do manual original. Não editar à mão sem necessidade.
   Estrutura: ver README.md e docs/ESTRUTURA-DE-DADOS.md */
var FAULTS = [
  {
    "id": "f01",
    "cat": "energia",
    "sev": "crit",
    "marca": "universal",
    "titulo": "Placa totalmente morta — sem LEDs, sem USB",
    "resumo": "Nenhuma tensão em nenhum ponto da placa",
    "freq": "MUITO COMUM",
    "sintomas": [
      "LED de status completamente apagado",
      "Nenhum consumo na fonte de bancada",
      "Nenhum aquecimento perceptível",
      "USB não enumera"
    ],
    "causas": [
      "Bateria invertida (polaridade ao contrário) — causa nº 1 em placas de quemop",
      "Curto direto de VBAT para GND: parafuso, fio prensado, solder ball ou capacitor de entrada em curto",
      "Buck de 5 V destruído por sobrecorrente",
      "MCU em curto interno (raro, mas possível após inversão)",
      "Trilha de VBAT rompida por sobrecorrente"
    ],
    "medir": [
      "VBAT ↔ GND desenergizado: acima de 100 kΩ após os capacitores carregarem",
      "Consumo com 1 V na fonte limitada a 200 mA: esperado 0 mA se houver trilha aberta",
      "Continuidade do conector XT30/XT60 até o primeiro componente de entrada",
      "Diodo de entrada em modo diodo: 0,3–0,7 V direto, ∞ inverso"
    ],
    "passos": [
      "Meça VBAT↔GND. Curto abaixo de 20 Ω já explica o sintoma — e significa que você não deve energizar.",
      "Remova o TVS/diodo de entrada e re-meça. Se o curto sumiu, era ele. Esta é a falha mais comum pós-inversão.",
      "Sem curto: energize com 1 V / 200 mA. Zero mA indica trilha aberta na entrada.",
      "Se houver consumo alto com 1 V, toque nos componentes para achar o ponto quente.",
      "Verifique o capacitor de entrada: curto interno aterra o trilho e é dificílimo de ver a olho nu.",
      "Se o MCU aquecer com 1 V aplicado, o dano é interno e a placa é sucata de bancada."
    ],
    "solucao": "Substitua o TVS pelo mesmo código ou equivalente (SMAJ, SMF). Repare a trilha com jumper 30 AWG reforçado com solda. Se o MCU aquecer, não vale o custo do reparo.",
    "dica": "Anote a resistência VBAT↔GND de uma placa saudável do mesmo modelo. Isso transforma um diagnóstico de 30 minutos em 2 minutos."
  },
  {
    "id": "f02",
    "cat": "energia",
    "sev": "crit",
    "marca": "universal",
    "titulo": "Bateria invertida — placa liga mas nada funciona",
    "resumo": "LED fraco ou piscando, cheiro de queimado",
    "freq": "MUITO COMUM",
    "sintomas": [
      "LED pisca fraco ou acende e apaga",
      "Cheiro de componente queimado",
      "Consumo anormal na fonte",
      "Aquecimento em algum ponto da placa"
    ],
    "causas": [
      "TVS de entrada morreu em curto (protegeu o resto)",
      "Buck queimado pela tensão reversa",
      "LDO atingido em cascata",
      "MCU exposto diretamente à tensão reversa"
    ],
    "medir": [
      "VBAT↔GND após remover o TVS",
      "Saída do buck: 4,90 a 5,20 V",
      "Trilho de 3,3 V: 3,25 a 3,35 V",
      "Consumo em repouso: 30 a 120 mA"
    ],
    "passos": [
      "Remova o TVS e re-meça VBAT↔GND. Se o curto desapareceu, troque o TVS e prossiga.",
      "Energize com corrente limitada e meça a saída do buck. Morta: substitua o buck.",
      "Com 5 V presente, meça 3,3 V. Morto: substitua o LDO.",
      "Com os dois trilhos corretos, teste o DFU. Se o MCU não responde, foi atingido.",
      "Se o MCU responde mas algum periférico não, verifique cada um isoladamente."
    ],
    "solucao": "Ordem de troca: TVS, buck, LDO. Cada peça substituída deve ser re-testada antes de passar à próxima — assim você sabe exatamente onde o dano parou.",
    "dica": "A inversão de polaridade é a falha que mais destrói FC em campo. Em builds novos, teste a polaridade do conector com o multímetro antes da primeira energização."
  },
  {
    "id": "f03",
    "cat": "energia",
    "sev": "high",
    "marca": "universal",
    "titulo": "USB funciona, bateria não alimenta",
    "resumo": "Placa viva apenas pelo USB",
    "freq": "COMUM",
    "sintomas": [
      "Tudo funciona conectado ao PC",
      "Ao conectar a bateria, nada",
      "Às vezes reinicia ao desconectar o USB"
    ],
    "causas": [
      "Diodo OR de entrada aberto no lado VBAT (falha mais comum)",
      "Buck de 5 V morto, com a lógica alimentada pelo USB",
      "Trilha de VBAT rompida entre conector e primeiro estágio",
      "TVS removido e não substituído, quebrando a continuidade em alguns layouts"
    ],
    "medir": [
      "Tensão logo após o conector de bateria, alimentando por VBAT",
      "Comparação dos dois lados do diodo OR em modo diodo",
      "Continuidade da trilha do conector até o buck"
    ],
    "passos": [
      "Alimente por VBAT com fonte limitada e meça o ponto imediatamente após o conector.",
      "Tensão não passa do conector: trilha aberta ou pad solto. Refaça a solda ou faça jumper.",
      "Tensão passa e o buck não gera 5 V: substitua buck e indutor associado.",
      "Verifique o diodo OR em modo diodo, comparando os dois lados. Ele deve conduzir em um sentido apenas.",
      "Confirme se o USB e o VBAT compartilham o mesmo nó após o diodo — isso explica por que o USB alimenta a lógica."
    ],
    "solucao": "Refaça a solda ou instale jumper na trilha. Substitua o buck quando morto e confirme o diodo OR. Caso típico de reparo rápido e barato.",
    "dica": "Se o TVS foi removido num reparo anterior e nunca substituído, verifique primeiro se a continuidade de entrada não foi quebrada junto."
  },
  {
    "id": "f04",
    "cat": "energia",
    "sev": "high",
    "marca": "universal",
    "titulo": "Reinicia ao armar / brown-out em pico de corrente",
    "resumo": "Voa normal, desliga quando os motores aceleram",
    "freq": "MUITO COMUM",
    "sintomas": [
      "Reinicia ao dar throttle",
      "Fica mais grave com bateria descarregada",
      "Melhora em bancada, piora em voo",
      "Pode ser confundido com failsafe"
    ],
    "causas": [
      "Capacitor de entrada com ESR alto (a causa nº 1 desta falha)",
      "Cabo de bateria fino, oxidado ou com solda fria",
      "Buck subdimensionado para a carga real",
      "Gauge de fio inadequado para a tensão do pack",
      "Bateria velha com C-rate insuficiente"
    ],
    "medir": [
      "VBAT na pad da FC durante motor_test em 10→40% de throttle: queda abaixo de 0,5 V",
      "Trilho de 5 V no mesmo teste: queda abaixo de 0,15 V",
      "Capacitância do capacitor de entrada, se tiver o instrumento",
      "Resistência do cabo de bateria (ponta a ponta, desenergizado)"
    ],
    "passos": [
      "Meça VBAT na pad da FC durante o motor_test. Queda acima de 0,8 V indica fonte ou cabo fraco.",
      "Meça o trilho de 5 V durante o mesmo teste. Queda acima de 0,3 V é anormal e aponta capacitor ou buck.",
      "Inspecione o capacitor de entrada: abaulamento no topo, vazamento ou capacitância baixa. ESR alto é invisível ao multímetro comum.",
      "Verifique a espessura e a qualidade da solda dos cabos de bateria. Fio fino cria resistência séria.",
      "Confirme a configuração de células na FC, para não haver corte precoce.",
      "Teste com uma bateria nova e com C-rate alto para descartar a bateria."
    ],
    "solucao": "Substitua o capacitor por low-ESR de valor igual ou maior (ex.: 1000 µF 35 V onde havia 470 µF 25 V). Adicione um segundo em paralelo junto às pads de VBAT, o mais perto possível. Troque os cabos por bitola compatível — 14 AWG para 4S–6S. Se persistir com tudo isso corrigido, o buck está subdimensionado e deve ser substituído.",
    "dica": "O teste do capacitor em throttle é o único que revela ESR alto. Medir capacitância com a placa parada dá leitura normal e engana."
  },
  {
    "id": "f05",
    "cat": "energia",
    "sev": "med",
    "marca": "universal",
    "titulo": "Trilho de 3,3 V baixo (2,8 a 3,0 V)",
    "resumo": "Placa liga mas é instável",
    "freq": "COMUM",
    "sintomas": [
      "Comportamento errático sem padrão",
      "Gyro detectado às vezes",
      "Config que não salva",
      "Boot que falha de forma aleatória"
    ],
    "causas": [
      "LDO degradado por calor acumulado",
      "Componente em fuga puxando o trilho",
      "MCU parcialmente danificado"
    ],
    "medir": [
      "Entrada do LDO (5 V), saída (3,3 V) e corrente do trilho em série",
      "Resistência do trilho 3,3 V contra GND (200 Ω a 5 kΩ com placa fria)"
    ],
    "passos": [
      "Meça entrada e saída do LDO. Entrada OK com saída baixa aponta LDO ou carga.",
      "Abra a trilha e insira o multímetro em série na escala de mA. Esperado: 80 a 180 mA.",
      "Corrente acima de 300 mA com tudo frio indica fuga em algum consumidor.",
      "Remova o IMU e veja se a corrente cai. Se cair, o IMU é o consumidor.",
      "Se não cair, remova a flash e repita o teste."
    ],
    "solucao": "Substitua o LDO quando a corrente estiver normal e a tensão ainda baixa. Se a corrente estiver alta, isole e substitua o consumidor — trocar o LDO não resolve fuga.",
    "dica": "Medir a corrente do trilho de 3,3 V é o teste que separa LDO ruim de componente em fuga. Sem ele você troca o LDO à toa."
  },
  {
    "id": "f06",
    "cat": "boot",
    "sev": "crit",
    "marca": "universal",
    "titulo": "Não entra em modo bootloader / PC não reconhece",
    "resumo": "Botão BOOT pressionado sem efeito",
    "freq": "MUITO COMUM",
    "sintomas": [
      "PC não mostra nenhum dispositivo novo",
      "Nem dispositivo desconhecido aparece",
      "Botão BOOT sem resposta ao pressionar",
      "Funciona em alguns PCs e não em outros"
    ],
    "causas": [
      "Botão BOOT morto por uso ou por solda fria",
      "Pull-down de BOOT0 aberto",
      "Cristal ou capacitores de carga defeituosos",
      "NRST preso em 0 V por capacitor em curto",
      "TVS de ESD do USB em curto",
      "Resistores série de D+/D− abertos",
      "Driver DFU ausente no PC (não é defeito da placa)"
    ],
    "medir": [
      "Continuidade dos terminais do botão ao pressionar",
      "Resistência BOOT0↔GND: tipicamente 10 kΩ",
      "Tensão no NRST durante a tentativa de boot: não pode ser 0 V fixo",
      "Continuidade do conector USB: VBUS, D+, D−, GND",
      "TVS de D+/D− em modo diodo"
    ],
    "passos": [
      "Pressione BOOT e meça continuidade. Sem continuidade, faça jumper direto BOOT0→3,3 V, energize, remova o jumper e conecte o USB — esse é o método manual e infalível.",
      "Meça o pull-down de BOOT0. Aberto, a placa pode bootar no modo errado.",
      "Com osciloscópio, confirme a oscilação do cristal. Sem oscilação, troque o cristal e os dois capacitores de 10–22 pF.",
      "Confirme 3,3 V presente durante o boot e que o NRST não está permanentemente aterrado.",
      "Verifique os TVS de D+/D− em modo diodo. Em curto, o PC vê a porta em curto e nem abre enumeration.",
      "Teste em outro computador com outro cabo antes de qualquer reparo."
    ],
    "solucao": "Substitua o botão ou use jumper, troque o cristal e os capacitores, substitua os TVS em curto. Instale os drivers de DFU e VCP do fabricante do MCU — em uma parcela relevante dos casos o problema é o PC, não a placa.",
    "dica": "O jumper direto BOOT0→3,3 V contorna qualquer defeito do botão e do pull-down. É o primeiro teste que um técnico faz e o mais rápido de todos."
  },
  {
    "id": "f07",
    "cat": "boot",
    "sev": "high",
    "marca": "universal",
    "titulo": "Boot intermitente — às vezes sobe, às vezes não",
    "resumo": "Funciona em 3 de 5 tentativas",
    "freq": "COMUM",
    "sintomas": [
      "Sobe de forma aleatória",
      "Às vezes falha mais quando fria",
      "Às vezes falha mais depois de aquecer",
      "Taxa de sucesso varia entre tentativas"
    ],
    "causas": [
      "Cold joint no MCU, no cristal ou nos capacitores de carga",
      "Capacitor de reset (100 nF no NRST) com ESR alto",
      "Cristal com trinca, que funciona a frio e falha aquecido",
      "Fluxo residual condutivo entre pinos do MCU",
      "Solda marginal no botão BOOT"
    ],
    "medir": [
      "Taxa de sucesso em 10 energizações consecutivas, anotada",
      "Inspeção com microscópio do cristal, dos capacitores de carga e do NRST",
      "Resistência NRST↔GND: comparar com o esperado"
    ],
    "passos": [
      "Energize 10 vezes e anote a taxa de sucesso. Esse número é a sua linha de base — sem ele você não sabe se o reparo funcionou.",
      "Com microscópio, inspecione e reflua o cristal, os dois capacitores de carga e o capacitor de reset.",
      "Repita o teste das 10 energizações. Se a taxa melhorou mas não zerou, troque o cristal.",
      "Limpe o fluxo residual com álcool isopropílico e escova, e sopre quente a 60–80 °C.",
      "Se o padrão é falhar mais quando aquecida, o suspeito é o cristal ou uma solda com trinca."
    ],
    "solucao": "Reflow com fluxo nos pontos críticos e substituição do cristal. O teste das 10 energizações antes e depois é o que mostra se o reparo funcionou.",
    "dica": "Aqueça a placa com secador de cabelo e teste novamente. Se o boot piorar com o calor, o cristal é o culpado — este teste rápido vale por meia hora de multímetro."
  },
  {
    "id": "f08",
    "cat": "boot",
    "sev": "med",
    "marca": "universal",
    "titulo": "MCU aquece muito com a placa fria",
    "resumo": "Consumo elevado sem motores e sem carga",
    "freq": "MENOS COMUM",
    "sintomas": [
      "Aquecimento perceptível ao toque em poucos segundos",
      "Consumo alto na fonte limitada",
      "Às vezes o LED acende mas nada responde"
    ],
    "causas": [
      "Curto interno no MCU",
      "Ponte de solda entre pinos, de um reparo anterior",
      "Pino do MCU em curto com trilha de alimentação"
    ],
    "medir": [
      "Consumo total da placa em repouso: normal 30 a 120 mA",
      "Temperatura ao toque em pontos específicos: MCU, LDO, buck, flash"
    ],
    "passos": [
      "Meça o consumo total. Acima de 200 mA em repouso há fuga.",
      "Inspecione com microscópio os pinos do MCU, especialmente no barramento SPI e I²C.",
      "Reflow com ar quente e fluxo pode resolver ponte fina criada em reparo anterior.",
      "Meça a resistência de cada pino do MCU contra GND em busca de curto.",
      "Se persistir após o reflow, o MCU está danificado internamente."
    ],
    "solucao": "Reflow para ponte de solda. Se o consumo persistir após limpeza e reflow, o MCU está danificado e a substituição só vale com estação de ar quente e experiência.",
    "dica": "Toque com o dedo (placa em 1 V, corrente limitada) para localizar o ponto quente. Você sente o componente em curto em segundos — é o teste mais rápido que existe para isso."
  },
  {
    "id": "f09",
    "cat": "boot",
    "sev": "med",
    "marca": "universal",
    "titulo": "Configuração não salva / no configuration a cada boot",
    "resumo": "Todo boot perde a configuração",
    "freq": "COMUM",
    "sintomas": [
      "Configura no Configurator, salva e perde no próximo boot",
      "Mensagem de erro ao salvar",
      "Blackbox sem arquivos",
      "Perfil de PID volta ao padrão"
    ],
    "causas": [
      "Flash SPI com setor defeituoso",
      "Solda fria nos pinos da flash (CLK, MOSI, MISO, CS)",
      "Blackbox esgotando setores e corrompendo o sistema de arquivos",
      "Chip select da flash preso"
    ],
    "medir": [
      "Continuidade de CLK, MOSI, MISO e CS entre flash e MCU",
      "Resistência do CS contra GND",
      "Capacidade de apagar e regravar um setor de teste"
    ],
    "passos": [
      "Apague o blackbox no Configurator e tente salvar novamente. Isso resolve a esgotamento de setores.",
      "Se persistir, reflua os pinos da flash com fluxo. Solda fria aqui é muito comum.",
      "Meça continuidade de cada pino da flash até o MCU.",
      "Verifique se o CS não está preso em GND, o que impediria a comunicação.",
      "Se a gravação falha sempre no mesmo setor, a flash tem defeito físico."
    ],
    "solucao": "Reflow dos pinos da flash. Se persistir, substitua a flash por outra de mesmo tamanho (8 ou 16 MB). O firmware lê o tamanho na inicialização.",
    "dica": "Antes de condenar a flash, teste com outra placa do mesmo modelo se a config salva nela. Isso separa defeito de firmware de defeito de hardware."
  }
];
