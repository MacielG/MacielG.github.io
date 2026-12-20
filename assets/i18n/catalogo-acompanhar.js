/* GC Solutions — dicionário PT→EN/ES da demo "catalogo-whatsapp/acompanhar".
   Cobre título, formulário do código, mapa, status, distâncias e erros.
   NÃO traduzidos (dado): nome da loja fictícia "Burger da Praça" e o código
   da entrega (ex.: E-4821). A mensagem aberta no WhatsApp ("Olá! Quero saber
   da entrega…") não é texto de tela — é corpo da conversa no app —, por isso
   fica fora. Distâncias/tempos com número vão nas rules, mantendo o formato. */
(window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({
  strings: {
    "__title__": ["Burger da Praça — track your delivery (demo)", "Burger da Praça — sigue tu entrega (demo)"],
    "__meta__": ["Track your Burger da Praça delivery.", "Sigue tu entrega de Burger da Praça."],
    "🛵 Acompanhar entrega": ["🛵 Track delivery", "🛵 Seguir entrega"],
    "Sua entrega": ["Your delivery", "Tu entrega"],
    "Código da entrega (a loja passa no WhatsApp)": ["Delivery code (the store shares it on WhatsApp)", "Código de la entrega (la tienda lo pasa por WhatsApp)"],
    "Ex.: E-4821": ["E.g.: E-4821", "Ej.: E-4821"],
    "Ver acompanhamento": ["Track delivery", "Ver seguimiento"],
    "Aguardando posição do entregador…": ["Waiting for the driver's position…", "Esperando la posición del repartidor…"],
    "entregador": ["driver", "repartidor"],
    "você": ["you", "tú"],
    "Mapa esquemático da entrega": ["Schematic delivery map", "Mapa esquemático de la entrega"],
    "Abrir posição no mapa": ["Open position on the map", "Abrir posición en el mapa"],
    "Falar com a loja no WhatsApp": ["Talk to the store on WhatsApp", "Hablar con la tienda por WhatsApp"],
    "Usar outro código": ["Use another code", "Usar otro código"],
    "Como funciona:": ["How it works:", "Cómo funciona:"],
    "a posição é compartilhada pelo entregador só durante a entrega e expira sozinha. Distância é aproximada, em linha reta — não é tempo de chegada.": ["the position is shared by the driver only during the delivery and expires on its own. Distance is approximate, in a straight line — it is not an arrival time.", "la posición la comparte el repartidor solo durante la entrega y vence sola. La distancia es aproximada, en línea recta: no es el tiempo de llegada."],
    "Demonstração — loja e dados fictícios.": ["Demo — fictional store and data.", "Demo: tienda y datos ficticios."],
    "Posição do entregador durante a sua entrega.": ["The driver's position during your delivery.", "La posición del repartidor durante tu entrega."],
    "Entrega encerrada": ["Delivery finished", "Entrega finalizada"],
    "✅ Entrega concluída": ["✅ Delivery completed", "✅ Entrega completada"],
    "O entregador parou de compartilhar a localização desta entrega.": ["The driver stopped sharing this delivery's location.", "El repartidor dejó de compartir la ubicación de esta entrega."],
    "Se ainda não recebeu, fale com a loja no WhatsApp.": ["If you haven't received it yet, talk to the store on WhatsApp.", "Si aún no lo recibiste, habla con la tienda por WhatsApp."],
    "Assim que ele começar a compartilhar, a posição aparece aqui.": ["As soon as they start sharing, the position will appear here.", "En cuanto empiece a compartir, la posición aparecerá aquí."],
    "Se nada aparecer em alguns minutos, confira se o código está certo ou fale com a loja —": ["If nothing shows up in a few minutes, check that the code is right or talk to the store —", "Si no aparece nada en unos minutos, revisa que el código sea correcto o habla con la tienda:"],
    "código errado ou entrega já encerrada não mostra posição.": ["a wrong code or an already finished delivery shows no position.", "un código incorrecto o una entrega ya finalizada no muestra posición."],
    "Posição expirada": ["Position expired", "Posición vencida"],
    "A última posição desta entrega é antiga e foi descartada.": ["The last position for this delivery is old and was discarded.", "La última posición de esta entrega es antigua y fue descartada."],
    "A entrega pode ter terminado; se ainda não recebeu, fale com a loja no WhatsApp.": ["The delivery may have ended; if you haven't received it yet, talk to the store on WhatsApp.", "La entrega puede haber terminado; si aún no lo recibiste, habla con la tienda por WhatsApp."],
    "Esse código não parece válido. Confira o código que a loja passou (ex.: E-4821) e tente de novo.": ["This code doesn't look valid. Check the code the store gave you (e.g.: E-4821) and try again.", "Este código no parece válido. Revisa el código que te pasó la tienda (ej.: E-4821) e inténtalo de nuevo."],
    "🛵 Entregador a caminho": ["🛵 Driver on the way", "🛵 Repartidor en camino"],
    "Última atualização": ["Last update", "Última actualización"],
    "agora há pouco": ["just now", "hace un momento"],
    "· precisão aproximada de": ["· accuracy of about", "· precisión aproximada de"],
    "· posição pode estar desatualizada": ["· position may be out of date", "· la posición puede estar desactualizada"],
    "m de você (aprox.)": ["m from you (approx.)", "m de ti (aprox.)"]
  },
  rules: [
    ["^([\\d.,]+) km de você \\(aprox\\.\\)$", "", "$1 km from you (approx.)", "$1 km de ti (aprox.)"],
    ["^([\\d.,]+) m de você \\(aprox\\.\\)$", "", "$1 m from you (approx.)", "$1 m de ti (aprox.)"],
    ["^Última atualização há (\\d+) min", "", "Last update $1 min ago", "Última actualización hace $1 min"],
    ["^há (\\d+) min$", "", "$1 min ago", "hace $1 min"],
    ["^Entrega (.+)$", "", "Delivery $1", "Entrega $1"]
  ]
});

/* complemento: título com nome da loja + fragmento de prosa */
(window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({
  strings: {
    "o entregador compartilha a posição só durante a entrega, pelo servidor da loja — este link atualiza em tempo real de qualquer aparelho e a posição expira sozinha ao encerrar. Distância é aproximada, em linha reta — não é tempo de chegada.": ["the driver shares their location only during the delivery, through the store's server — this link updates in real time from any device and the location expires on its own when the delivery ends. Distance is approximate, in a straight line — it is not an arrival time.", "el repartidor comparte la posición solo durante la entrega, por el servidor de la tienda — este enlace se actualiza en tiempo real desde cualquier dispositivo y la posición vence sola al finalizar. La distancia es aproximada, en línea recta — no es el tiempo de llegada."]
  },
  rules: [
    ["^🛵 Acompanhar entrega — (.+)$", "", "🛵 Track delivery — $1", "🛵 Seguir entrega — $1"]
  ]
});
