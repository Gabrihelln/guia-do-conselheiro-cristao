# Guia do Conselheiro Cristão: página de vendas

Site estático (HTML, CSS e JS puros), pronto para a Vercel. Não precisa de build.

## Planos
- **Básico:** só o guia, R$ 12,90.
- **Completo (promoção):** guia + 4 bônus, de R$ 47,00 por R$ 27,00.

## Publicar na Vercel
1. Em vercel.com, clique em **Add New → Project** e importe este repositório.
2. Framework Preset: **Other**. Deixe Build Command e Output Directory vazios.
3. Clique em **Deploy**. Cada push na branch `main` publica de novo sozinho.

## Pendências antes de anunciar
- **Checkout:** cole os links no topo do `site.js`, em `CHECKOUT.basico` e `CHECKOUT.completo`. Só os botões dos planos vão ao checkout (com as UTMs do anúncio); os outros rolam até a oferta.
- **Meta Pixel:** troque `SEU_PIXEL_ID` no `index.html` pelo ID do pixel. O clique nos planos envia o evento CliqueCheckout com o plano escolhido.
