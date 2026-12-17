/* Dados de diagnóstico — Manual de Bancada FC FPV · REV 4.0
   Gerado a partir do manual original. Não editar à mão sem necessidade.
   Estrutura: ver README.md e docs/ESTRUTURA-DE-DADOS.md */
var RESULTS = {
  "res_curto": {
    "faults": [
      "f01",
      "f02"
    ],
    "extra": "curto"
  },
  "res_energia": {
    "faults": [
      "f01",
      "f02",
      "f03",
      "f04",
      "f05"
    ],
    "extra": "buck"
  },
  "res_ldo_baixo": {
    "faults": [
      "f05"
    ],
    "extra": "ldo"
  },
  "res_ldo_curto": {
    "faults": [
      "f05"
    ],
    "extra": "ldo",
    "nota": "Saída igual à entrada indica LDO em curto. NÃO continue energizando: 5 V no barramento de 3,3 V destrói MCU, IMU e flash em segundos."
  },
  "res_ldo_zero": {
    "faults": [
      "f05"
    ],
    "extra": "ldo",
    "nota": "Saída em 0 V com entrada presente indica LDO aberto ou queimado. Substitua antes de testar novamente."
  },
  "res_multimetro": {
    "faults": [],
    "extra": null,
    "nota": "Sem multímetro não existe diagnóstico confiável de bancada. Um multímetro de entrada já resolve: escala de 200 Ω, 20 kΩ, modo diodo e continuidade são as quatro funções que você vai usar o tempo todo."
  },
  "res_invertida": {
    "faults": [
      "f02"
    ],
    "extra": "curto",
    "nota": "Remova o TVS de entrada e re-meça VBAT↔GND antes de energizar qualquer coisa. Esse é o primeiro passo obrigatório pós-inversão."
  },
  "res_invertida_grave": {
    "faults": [
      "f02",
      "f01"
    ],
    "extra": "curto",
    "nota": "Cheiro de queimado indica dano já consumado. Siga a ordem TVS, buck, LDO e só então teste o DFU. Re-teste cada peça substituída antes de passar à próxima."
  },
  "res_boot": {
    "faults": [
      "f06",
      "f07",
      "f08",
      "f09"
    ],
    "extra": "boot"
  },
  "res_boot_intermitente": {
    "faults": [
      "f07"
    ],
    "extra": "boot"
  },
  "res_boot_cristal": {
    "faults": [
      "f07"
    ],
    "extra": "boot",
    "nota": "Taxa alta de sucesso aponta solda marginal no cristal ou nos capacitores de carga. Reflow resolve na maioria dos casos."
  },
  "res_usb_driver": {
    "faults": [
      "f19"
    ],
    "extra": "usb",
    "nota": "Driver de DFU ou VCP ausente é a causa mais comum. Instale os drivers do fabricante do MCU e reinicie o PC antes de abrir a placa."
  },
  "res_usb_conector": {
    "faults": [
      "f19",
      "f20"
    ],
    "extra": "usb"
  },
  "res_usb_cabo": {
    "faults": [
      "f19"
    ],
    "extra": "usb",
    "nota": "Cabos somente carga não têm D+ e D−. Teste em porta USB2 traseira, sem hub, com três cabos diferentes, antes de abrir a placa."
  },
  "res_imu_notfound": {
    "faults": [
      "f10"
    ],
    "extra": "imu"
  },
  "res_imu_drift": {
    "faults": [
      "f11"
    ],
    "extra": "imu"
  },
  "res_imu_vibracao": {
    "faults": [
      "f12",
      "f11"
    ],
    "extra": "imu",
    "nota": "Vibração é a causa mais provável. Analise o blackbox e trate a mecânica antes de mexer em PID ou trocar peça."
  },
  "res_imu_termico": {
    "faults": [
      "f10",
      "f11"
    ],
    "extra": "imu",
    "nota": "Falha que aparece ao aquecer aponta solda marginal ou cristal, que funcionam a frio e falham quentes. O teste do secador confirma."
  },
  "res_motor_sinal": {
    "faults": [
      "f13",
      "f14"
    ],
    "extra": "motor"
  },
  "res_motor_esc": {
    "faults": [
      "f14",
      "f13"
    ],
    "extra": "mosfet"
  },
  "res_motor_motor": {
    "faults": [
      "f13"
    ],
    "extra": "motor",
    "nota": "Motor ruim em qualquer saída confirma defeito do motor. Meça os enrolamentos e verifique a isolação contra a carcaça."
  },
  "res_motor_cruzado": {
    "faults": [
      "f13"
    ],
    "extra": "motor",
    "nota": "Faça o teste cruzado ANTES de qualquer conclusão: motor suspeito em outra saída, motor bom na saída suspeita. Sem isso, qualquer diagnóstico é palpite."
  },
  "res_motor_dessinc": {
    "faults": [
      "f15",
      "f14"
    ],
    "extra": "mosfet"
  },
  "res_brownout": {
    "faults": [
      "f04"
    ],
    "extra": "buck"
  },
  "res_disarm": {
    "faults": [
      "f12",
      "f04"
    ],
    "extra": null,
    "nota": "Desarme sem reinício aponta falha lógica ou de sensor, não de alimentação. Leia as flags de arming e analise o blackbox."
  },
  "res_uart_gps": {
    "faults": [
      "f17",
      "f26"
    ],
    "extra": null
  },
  "res_uart_rx": {
    "faults": [
      "f17",
      "f23",
      "f24"
    ],
    "extra": null
  },
  "res_uart_vtx": {
    "faults": [
      "f17",
      "f21",
      "f18"
    ],
    "extra": "usb"
  },
  "res_sensor_baro": {
    "faults": [
      "f25"
    ],
    "extra": "baro"
  },
  "res_hubs": {
    "faults": [
      "f17",
      "f05"
    ],
    "extra": "ldo",
    "nota": "Vários periféricos caindo ao mesmo tempo quase sempre indica a fonte comum: o trilho de 5 V ou o de 3,3 V. Meça a tensão e a corrente dos dois antes de investigar cada periférico."
  },
  "res_osd_ausente": {
    "faults": [
      "f21"
    ],
    "extra": null
  },
  "res_osd_quadrado": {
    "faults": [
      "f21"
    ],
    "extra": null,
    "nota": "Quadrado preto fixo costuma indicar chip OSD vivo mas sem sincronismo de vídeo, ou câmera desconectada. Teste com outra câmera antes de condenar o chip."
  },
  "res_osd_chip": {
    "faults": [
      "f21"
    ],
    "extra": null
  },
  "res_osd_ruido": {
    "faults": [
      "f22"
    ],
    "extra": "buck",
    "nota": "Ruído que piora com o throttle é sempre alimentação ou ground loop, não OSD. Meça o ripple do trilho de 5 V."
  }
};
