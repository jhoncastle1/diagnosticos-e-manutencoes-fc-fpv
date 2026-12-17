/* Dados de diagnóstico — Manual de Bancada FC FPV · REV 4.0
   Gerado a partir do manual original. Não editar à mão sem necessidade.
   Estrutura: ver README.md e docs/ESTRUTURA-DE-DADOS.md */
var QUIZ = {
  "start": {
    "q": "Qual é o sintoma principal que você está vendo?",
    "opts": [
      [
        "Não liga de jeito nenhum",
        "energia_morta"
      ],
      [
        "Liga, mas o PC não reconhece",
        "usb_problema"
      ],
      [
        "Liga e conecta, mas não tem giroscópio",
        "imu_problema"
      ],
      [
        "Nenhum motor responde",
        "motor_problema"
      ],
      [
        "Um motor específico não gira",
        "motor_um"
      ],
      [
        "Reinicia ou desarma em throttle alto",
        "energia_brownout"
      ],
      [
        "Voa torto ou deriva sempre para o mesmo lado",
        "imu_drift"
      ],
      [
        "Periférico sumiu (GPS, RX, VTX)",
        "uart_problema"
      ],
      [
        "Sem OSD ou vídeo com listras",
        "osd_problema"
      ],
      [
        "Recebi bateria invertida",
        "invertida"
      ],
      [
        "Barômetro ou altitude com problema",
        "sensor_problema"
      ]
    ]
  },
  "energia_morta": {
    "q": "Com a placa energizada por fonte limitada, algum LED acende?",
    "opts": [
      [
        "Nenhum LED acende",
        "energia_morta_semled"
      ],
      [
        "O LED acende fraco ou pisca",
        "invertida"
      ],
      [
        "Acende normal, mas é inconstante",
        "boot_intermitente"
      ],
      [
        "Não tenho fonte limitada para testar",
        "energia_morta_semfonte"
      ]
    ]
  },
  "energia_morta_semled": {
    "q": "Você já mediu a resistência entre VBAT e GND com a placa DESENERGIZADA?",
    "opts": [
      [
        "Sim, deu menos de 20 ohms",
        "curto_vbat"
      ],
      [
        "Sim, deu valor alto (acima de 100 k)",
        "sem_curto_entrada"
      ],
      [
        "Ainda não medi",
        "curto_vbat"
      ]
    ]
  },
  "curto_vbat": {
    "q": "Curto provável de entrada. O que você quer fazer primeiro?",
    "opts": [
      [
        "Seguir o procedimento de localização de curto",
        "res_curto"
      ],
      [
        "Ver as falhas de alimentação completas",
        "res_energia"
      ]
    ]
  },
  "sem_curto_entrada": {
    "q": "Sem curto na entrada, o sinal é trilha aberta ou buck morto. Qual trilho está ausente?",
    "opts": [
      [
        "Nem 5 V nem 3,3 V aparecem",
        "res_energia"
      ],
      [
        "5 V aparece, 3,3 V não",
        "ldo_baixo"
      ],
      [
        "3,3 V aparece, mas a placa não responde",
        "res_boot"
      ]
    ]
  },
  "ldo_baixo": {
    "q": "Confirme o valor exato do trilho de 3,3 V medido:",
    "opts": [
      [
        "Está entre 2,8 e 3,1 V",
        "res_ldo_baixo"
      ],
      [
        "Está próximo de 5 V, sem queda",
        "res_ldo_curto"
      ],
      [
        "Está em 0 V",
        "res_ldo_zero"
      ]
    ]
  },
  "energia_morta_semfonte": {
    "q": "Sem fonte limitada, não energize. Você consegue medir apenas desenergizado?",
    "opts": [
      [
        "Sim, tenho multímetro",
        "curto_vbat"
      ],
      [
        "Não tenho multímetro",
        "res_multimetro"
      ]
    ]
  },
  "invertida": {
    "q": "Bateria invertida. A placa tem cheiro de queimado ou aquecimento visível?",
    "opts": [
      [
        "Sim, tem cheiro de queimado",
        "res_invertida_grave"
      ],
      [
        "Não, só não funciona",
        "res_invertida"
      ]
    ]
  },
  "usb_problema": {
    "q": "O que acontece quando você conecta o cabo USB?",
    "opts": [
      [
        "Nada aparece no PC, nem dispositivo desconhecido",
        "usb_nada"
      ],
      [
        "Aparece algo, mas com erro de driver",
        "res_usb_driver"
      ],
      [
        "A porta aparece e desaparece",
        "res_usb_conector"
      ],
      [
        "Aparece, conecta, mas não entra em DFU",
        "res_boot"
      ]
    ]
  },
  "usb_nada": {
    "q": "Você já testou outro cabo e outra porta USB direta no PC?",
    "opts": [
      [
        "Sim, e continua igual",
        "res_usb_conector"
      ],
      [
        "Não, vou testar cabo e porta primeiro",
        "res_usb_cabo"
      ]
    ]
  },
  "imu_problema": {
    "q": "O que o Configurator mostra?",
    "opts": [
      [
        "Mensagem de gyro not found",
        "res_imu_notfound"
      ],
      [
        "Detecta, mas não responde ao movimento",
        "imu_drift"
      ],
      [
        "Detecta e responde, mas o quad voa mal",
        "imu_drift"
      ]
    ]
  },
  "imu_drift": {
    "q": "Em que condição o problema aparece?",
    "opts": [
      [
        "Deriva sempre, mesmo parado",
        "res_imu_drift"
      ],
      [
        "Só em manobras ou throttle alto",
        "res_imu_vibracao"
      ],
      [
        "Só depois de aquecer",
        "res_imu_termico"
      ]
    ]
  },
  "motor_problema": {
    "q": "Ao usar o motor_test, quantos motores respondem?",
    "opts": [
      [
        "Nenhum motor responde",
        "motor_nenhum"
      ],
      [
        "Dois ou três respondem",
        "motor_um"
      ],
      [
        "Respondem mas tremem ou param",
        "res_motor_dessinc"
      ]
    ]
  },
  "motor_nenhum": {
    "q": "A FC está reconhecendo o ESC?",
    "opts": [
      [
        "Sim, o ESC aparece na telemetria",
        "res_motor_sinal"
      ],
      [
        "Não, o ESC não é reconhecido",
        "res_motor_esc"
      ],
      [
        "Não sei verificar isso",
        "res_motor_sinal"
      ]
    ]
  },
  "motor_um": {
    "q": "Você já fez o teste cruzado, colocando o motor suspeito em outra saída?",
    "opts": [
      [
        "Sim, o motor continua ruim em outra saída",
        "res_motor_motor"
      ],
      [
        "Sim, a saída continua ruim com outro motor",
        "res_motor_esc"
      ],
      [
        "Ainda não fiz o teste cruzado",
        "res_motor_cruzado"
      ]
    ]
  },
  "energia_brownout": {
    "q": "Como você identifica o desarme?",
    "opts": [
      [
        "Reinicia, todos os LEDs piscam",
        "res_brownout"
      ],
      [
        "Desarma sem reiniciar",
        "res_disarm"
      ],
      [
        "Vibra forte antes de cair",
        "res_imu_vibracao"
      ]
    ]
  },
  "uart_problema": {
    "q": "Qual periférico está ausente?",
    "opts": [
      [
        "GPS",
        "res_uart_gps"
      ],
      [
        "Receptor de rádio",
        "res_uart_rx"
      ],
      [
        "VTX ou câmera",
        "res_uart_vtx"
      ],
      [
        "Vários periféricos ao mesmo tempo",
        "res_hubs"
      ]
    ]
  },
  "osd_problema": {
    "q": "Como é o sintoma na tela?",
    "opts": [
      [
        "Nenhum texto, só imagem limpa",
        "res_osd_ausente"
      ],
      [
        "Aparece um quadrado preto fixo",
        "res_osd_quadrado"
      ],
      [
        "Texto corrompido ou piscando",
        "res_osd_chip"
      ],
      [
        "Imagem com listras que pioram com throttle",
        "res_osd_ruido"
      ]
    ]
  },
  "boot_intermitente": {
    "q": "Quantas vezes de 10 a placa sobe com sucesso?",
    "opts": [
      [
        "Menos da metade das vezes",
        "res_boot_intermitente"
      ],
      [
        "Quase sempre, falha raramente",
        "res_boot_cristal"
      ],
      [
        "Ainda não contei",
        "res_boot_intermitente"
      ]
    ]
  },
  "sensor_problema": {
    "q": "Qual sensor apresenta o problema?",
    "opts": [
      [
        "Barômetro não detectado ou altitude travada",
        "res_sensor_baro"
      ],
      [
        "Altitude varia de forma absurda",
        "res_sensor_baro"
      ],
      [
        "Algo mais nos sensores auxiliares",
        "res_sensor_baro"
      ]
    ]
  }
};
