// LINKS DE CHECKOUT: cole aqui o link de cada plano. Os botões com data-checkout="basico" ou "completo" passam a usar o link certo.
const CHECKOUT = {
  basico: "https://pay.wiapy.com/Zqy2INAd_Fr",    // Plano Básico, R$ 12,90 (só o guia). Ex.: https://pay.wiapy.com/...
  completo: "https://pay.wiapy.com/0QtaSZC7goV"   // Plano Completo, R$ 27,00 (guia + 4 bônus)
};

// Repassa ao checkout os parâmetros que vieram do anúncio (UTMs, fbclid etc.) para não perder o rastreamento.
function linkCheckout(base) {
  const url = new URL(base);
  new URLSearchParams(location.search).forEach((valor, chave) => {
    if (!url.searchParams.has(chave)) url.searchParams.append(chave, valor);
  });
  return url.href;
}
document.querySelectorAll("a[data-checkout]").forEach(link => {
  const base = CHECKOUT[link.dataset.checkout] || "";
  if (base.startsWith("https://")) link.href = linkCheckout(base);
  // Conta no Meta quem clicou para ir ao checkout (evento próprio, com o plano escolhido).
  link.addEventListener("click", () => {
    if (typeof fbq === "function") fbq("trackCustom", "CliqueCheckout", {plano: link.dataset.checkout});
  });
});

// Botão fixo: some enquanto a oferta está na tela.
function atualizar(){const rect=document.querySelector("#oferta").getBoundingClientRect();document.querySelector(".sticky").hidden=scrollY<innerHeight||rect.top<innerHeight&&rect.bottom>0}
addEventListener("scroll",atualizar,{passive:true});addEventListener("resize",atualizar);atualizar();
