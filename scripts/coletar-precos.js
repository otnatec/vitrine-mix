// Coleta os preços atuais de todos os produtos da Vitrini Mix no Mercado Livre.
//
// Como usar:
// 1. Abra https://www.mercadolivre.com.br/afiliados/hub logado na conta de afiliado.
// 2. Abra o Console do navegador (F12 > Console), cole este arquivo inteiro e aperte Enter.
// 3. Espere terminar (cerca de 3 minutos). Um arquivo precos.json será baixado.
// 4. Rode: python scripts/aplicar-precos.py precos.json
//
// Ele abre cada link de afiliado (meli.la) num quadro invisível e lê o card do produto,
// que é exatamente o que o cliente vê depois de clicar no site.
(async () => {
  const SITE = 'https://vitrine-mixx.otnatec.workers.dev';
  const produtos = await fetch(`${SITE}/api/produtos.json`).then((r) => r.json());
  const codes = produtos.map((p) => p.l.split('/').pop());
  const money = (l) => {
    const m = l.match(/([\d.]+) reais(?: com (\d+) centavos?)?/);
    return m ? Number(m[1].replace(/\./g, '')) + (m[2] ? Number(m[2]) / 100 : 0) : null;
  };
  const grab = (code) => new Promise((res) => {
    const f = document.createElement('iframe');
    f.style.cssText = 'position:fixed;left:-3000px;top:0;width:1200px;height:900px';
    document.body.appendChild(f);
    f.src = 'https://meli.la/' + code;
    let i = 0;
    const t = setInterval(() => {
      i++;
      let c = null;
      try { c = f.contentDocument && f.contentDocument.querySelector('.poly-card'); } catch (e) { /* ainda carregando */ }
      if (!c && i <= 40) return;
      clearInterval(t);
      f.remove();
      if (!c) return res(null);
      const a = [...c.querySelectorAll('.andes-money-amount')].map((x) => (x.className.includes('previous') ? 'P:' : '') + x.getAttribute('aria-label'));
      const txt = c.innerText;
      const off = (txt.match(/\d+% OFF[^\n]*/) || [''])[0];
      const prevL = a.find((x) => x.startsWith('P:'));
      const iNow = a.findIndex((x) => x.includes('Agora'));
      const nonP = a.filter((x) => !x.startsWith('P:'));
      const cur = iNow >= 0 ? money(a[iNow]) : money(nonP[0]);
      const after = iNow >= 0 ? a[iNow + 1] : nonP[1];
      const other = /em outros meios/.test(txt) && after ? money(after) : null;
      const note = /com Cupom/.test(off) ? 'com cupom' : /no Pix/.test(off) ? 'no Pix' : null;
      const m = txt.match(/Classificação ([\d.]+) de 5.*?Mais de ([\d.]+)(mil)? produtos/);
      res([cur, prevL ? money(prevL) : null, other, note, m ? Number(m[1]) : null, m ? Number(m[2].replace(/\./g, '')) * (m[3] ? 1000 : 1) : null]);
    }, 500);
  });
  const out = {};
  for (const [n, code] of codes.entries()) {
    out[code] = await grab(code);
    console.log(`${n + 1}/${codes.length}`, code, out[code]);
  }
  const blob = new Blob([JSON.stringify(out)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'precos.json';
  a.click();
  console.log('Pronto! Sem dados:', Object.entries(out).filter(([, v]) => !v).map(([k]) => k));
})();
