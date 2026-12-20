(window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({
  strings: {
    "__title__": ["Marketing dashboard — campaign metrics (demo)", "Panel de marketing — métricas de campaña (demo)"],
    "Dashboard de marketing — métricas de campanha (demo)": ["Marketing dashboard — campaign metrics (demo)", "Panel de marketing — métricas de campaña (demo)"],
    "Dashboard de marketing — Loja Aurora (demo)": ["Marketing dashboard — Aurora Store (demo)", "Panel de marketing — Tienda Aurora (demo)"],
    "Prévia com dados fictícios de uma loja fictícia de cosméticos naturais. É o mesmo ofício do dashboard de vendas, aplicado a mídia: investimento, alcance, cliques e conversões de cada campanha num lugar só, para decidir onde o dinheiro rende e onde ele vaza. Na entrega, o painel é ligado aos relatórios das plataformas de anúncio (Meta Ads, Google Ads, TikTok Ads) e atualiza a cada exportação — sem planilha refeita na mão.": ["Preview with fictional data from a fictional natural cosmetics store. It is the same craft as the sales dashboard, applied to media: investment, reach, clicks and conversions from every campaign in one place, so you can decide where the money performs and where it leaks. On delivery, the dashboard is connected to the ad platforms' reports (Meta Ads, Google Ads, TikTok Ads) and updates with each export — no spreadsheet rebuilt by hand.", "Vista previa con datos ficticios de una tienda ficticia de cosméticos naturales. Es el mismo oficio del panel de ventas, aplicado a los medios: inversión, alcance, clics y conversiones de cada campaña en un solo lugar, para decidir dónde rinde el dinero y dónde se escapa. En la entrega, el panel se conecta a los informes de las plataformas de anuncios (Meta Ads, Google Ads, TikTok Ads) y se actualiza con cada exportación, sin rehacer hojas de cálculo a mano."],
    "Período": ["Period", "Período"],
    "Últimos 30 dias": ["Last 30 days", "Últimos 30 días"],
    "Últimos 14 dias": ["Last 14 days", "Últimos 14 días"],
    "Últimos 7 dias": ["Last 7 days", "Últimos 7 días"],
    "Plataforma": ["Platform", "Plataforma"],
    "Todas as plataformas": ["All platforms", "Todas las plataformas"],
    "Investimento": ["Investment", "Inversión"],
    "Alcance": ["Reach", "Alcance"],
    "pessoas alcançadas": ["people reached", "personas alcanzadas"],
    "Cliques": ["Clicks", "Clics"],
    "CPC médio": ["Average CPC", "CPC promedio"],
    "custo por clique": ["cost per click", "costo por clic"],
    "Conversões": ["Conversions", "Conversiones"],
    "Receita atribuída": ["Attributed revenue", "Ingresos atribuidos"],
    "Investimento por dia": ["Investment per day", "Inversión por día"],
    "Quanto foi gasto em mídia em cada dia do período.": ["How much was spent on media on each day of the period.", "Cuánto se gastó en medios en cada día del período."],
    "Investimento diário": ["Daily investment", "Inversión diaria"],
    "Funil do período": ["Period funnel", "Embudo del período"],
    "De quem viu o anúncio até quem comprou.": ["From who saw the ad to who bought.", "Desde quién vio el anuncio hasta quién compró."],
    "Campanhas": ["Campaigns", "Campañas"],
    "Ordenadas por receita atribuída. ROAS = receita ÷ investimento: abaixo de 1, a campanha devolve menos do que custou.": ["Sorted by attributed revenue. ROAS = revenue ÷ investment: below 1, the campaign returns less than it cost.", "Ordenadas por ingresos atribuidos. ROAS = ingresos ÷ inversión: por debajo de 1, la campaña devuelve menos de lo que costó."],
    "Campanha": ["Campaign", "Campaña"],
    "Custo/conv.": ["Cost/conv.", "Costo/conv."],
    "Receita": ["Revenue", "Ingresos"],
    "Investimento por plataforma": ["Investment by platform", "Inversión por plataforma"],
    "Onde o orçamento está concentrado no recorte escolhido.": ["Where the budget is concentrated in the selected view.", "Dónde se concentra el presupuesto en el recorte elegido."],
    "Demonstração com loja, campanhas e valores 100% fictícios, gerados no navegador para esta prévia. Nenhum resultado de cliente é exibido ou prometido: na entrega, os números vêm dos relatórios reais das suas campanhas.": ["Demonstration with a 100% fictional store, campaigns and figures, generated in the browser for this preview. No client results are shown or promised: on delivery, the numbers come from your campaigns' real reports.", "Demostración con tienda, campañas y valores 100% ficticios, generados en el navegador para esta vista previa. No se muestra ni se promete ningún resultado de cliente: en la entrega, los números vienen de los informes reales de sus campañas."],
    "CTR de": ["CTR of", "CTR de"],
    "(cliques ÷ alcance)": ["(clicks ÷ reach)", "(clics ÷ alcance)"],
    "custo por conversão de": ["cost per conversion of", "costo por conversión de"],
    "ROAS de": ["ROAS of", "ROAS de"],
    "(receita ÷ investimento)": ["(revenue ÷ investment)", "(ingresos ÷ inversión)"],
    "Leitura do período:": ["Reading of the period:", "Lectura del período:"],
    "a campanha de maior retorno é": ["the highest-return campaign is", "la campaña de mayor retorno es"],
    "A campanha": ["The campaign", "La campaña"],
    "Na entrega, essa leitura sai dos relatórios reais das suas campanhas, no período que você escolher.": ["On delivery, this reading comes from your campaigns' real reports, for the period you choose.", "En la entrega, esta lectura sale de los informes reales de sus campañas, en el período que usted elija."],
    "Nenhum registro neste recorte.": ["No records in this view.", "Ningún registro en este recorte."],
    "Investimento · Alcance · CTR · CPC · Conversões · ROAS ·": ["Investment · Reach · CTR · CPC · Conversions · ROAS ·", "Inversión · Alcance · CTR · CPC · Conversiones · ROAS ·"]
  },
  rules: [
    ["^média de (.+) por dia$", "", "average of $1 per day", "promedio de $1 por día"],
    ["^Dia (\\d+): (.+)$", "", "Day $1: $2", "Día $1: $2"],
    ["^\\(ROAS ([\\d.,]+)\\)\\.$", "", "(ROAS $1).", "(ROAS $1)."],
    ["^fecha o período com ROAS ([\\d.,]+) — devolve menos do que custa e é a primeira candidata a pausar ou reformular\\. ", "", "ends the period with ROAS $1 — it returns less than it costs and is the first candidate to pause or rework. ", "cierra el período con un ROAS de $1: devuelve menos de lo que cuesta y es la primera candidata a pausar o reformular. "]
  ]
});

/* complemento: segunda frase do insight (mesmo nó de texto) */
(window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({
  strings: {},
  rules: [
    ["Na entrega, essa leitura sai dos relatórios reais das suas campanhas, no período que você escolher\\.", "", "In the real delivery, this reading comes from your campaigns' actual reports, for the period you choose.", "En la entrega real, esta lectura sale de los informes reales de tus campañas, en el período que elijas."]
  ]
});
