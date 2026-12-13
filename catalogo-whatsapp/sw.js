// Service worker do push do painel (D-38) — copiar p/ a MESMA pasta do
// painel.html como sw.js (service worker só controla a própria origem/
// caminho). O painel registra com navigator.serviceWorker.register(
// "./sw.js") e assina com a chave pública de GET /lojas/<slug>/integracoes.
// Sem este arquivo na origem do painel, push com painel fechado não
// funciona — o backend sozinho não alcança o aparelho.
self.addEventListener("push", (evento) => {
  let dados = {};
  try { dados = evento.data ? evento.data.json() : {}; } catch { dados = {}; }
  const titulo = dados.titulo || "Pedido novo";
  evento.waitUntil(self.registration.showNotification(titulo, {
    body: dados.corpo || "Abra o painel para ver o pedido.",
    tag: dados.codigo ? `pedido-${dados.codigo}` : "pedido-novo",
    renotify: true,
    data: { url: dados.url || "./painel.html", codigo: dados.codigo || null },
  }));
});

self.addEventListener("notificationclick", (evento) => {
  evento.notification.close();
  const destino = new URL(
    evento.notification.data?.url || "./painel.html", self.location.href).href;
  evento.waitUntil((async () => {
    const janelas = await clients.matchAll({
      type: "window", includeUncontrolled: true });
    for (const janela of janelas) {
      if (janela.url === destino && "focus" in janela) return janela.focus();
    }
    return clients.openWindow(destino);
  })());
});
