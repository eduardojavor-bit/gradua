// Guarda o app e as grades no aparelho para funcionar sem internet. O nome do cache muda a cada
// versão (gerado no build): a versão nova substitui a antiga na próxima vez que o app abrir.
// 54.0 Beta (skill edicoes-lite-completa): a Gradua Lite fica no mesmo site (.../gradua/lite/) e os caches são do site
// inteiro: cada edição tem o seu prefixo e só apaga os seus (a completa continua com 'gradua-', das versões antigas).
const PREFIXO = 'gradua-lite-';
const CACHE = PREFIXO + '63.2 Beta';
const DA_EDICAO = (n) => n.startsWith(PREFIXO) && (PREFIXO !== 'gradua-' || !n.startsWith('gradua-lite-'));
const ARQUIVOS = [
  './', 'index.html', 'gradua.js', 'estilos.css', 'manifest.webmanifest',
  'icones/icone-app.svg', 'icones/icone-app-maskable.svg', 'icones/apple-touch-icon.png', 'icones/icone-192.png', 'icones/icone-512.png',
  'icones/icone-maskable-512.png', 'icones/ic_combina.svg', 'icones/ic_capelo.svg',
  'icones/ic_nav_inicio.svg', 'icones/ic_nav_inicio_cheio.svg', 'icones/ic_nav_semestre.svg', 'icones/ic_nav_semestre_cheio.svg',
  'icones/ic_nav_grade.svg', 'icones/ic_nav_grade_cheio.svg',
  'icones/ic_nav_matricula.svg', 'icones/ic_nav_matricula_cheio.svg',
  'icones/ic_editar.svg', 'icones/ic_excluir.svg', 'icones/ic_visto.svg', 'icones/ic_abrir.svg', 'icones/ic_info.svg',
  'icones/ic_alca.svg', 'icones/ic_cor.svg', 'icones/ic_tema_auto.svg', 'icones/ic_tema_claro.svg', 'icones/ic_tema_escuro.svg', 'icones/ic_fechar.svg', 'icones/ic_mover_topo.svg', 'icones/ic_mover_cima.svg', 'icones/ic_mover_baixo.svg',
  'versao.json',
  'dados/ementas_gea_4_1.json?h=e8e500ff1be0', 'dados/ementas_gea_4_2.json?h=da87ecdf88d6', 'dados/ementas_gea_5_1.json?h=fdba7e54c46f', 'dados/ementas_geb_6_2.json?h=e961bfdd1033', 'dados/ementas_geb_8_1.json?h=b5e3387c6221', 'dados/ementas_geb_8_2.json?h=b5e3387c6221', 'dados/ementas_gec_7_1.json?h=77d4d91c358f', 'dados/ementas_gec_7_2.json?h=5510e42057d2', 'dados/ementas_gec_9_1.json?h=dae8b7a66d0e', 'dados/ementas_gec_9_2.json?h=dae8b7a66d0e', 'dados/ementas_gel_1_1.json?h=9e68c6a3ba0b', 'dados/ementas_gel_1_2.json?h=9e68c6a3ba0b', 'dados/ementas_gel_2_1.json?h=3ebfc565b754', 'dados/ementas_gel_2_2.json?h=3ebfc565b754', 'dados/ementas_gep_1_1.json?h=d7cd92da5ca2', 'dados/ementas_gep_1_2.json?h=d7cd92da5ca2', 'dados/ementas_gep_3_1.json?h=5ada1944b978', 'dados/ementas_gep_3_2.json?h=5ada1944b978', 'dados/ementas_ges_1_1.json?h=4663c61ab84c', 'dados/ementas_ges_1_2.json?h=4663c61ab84c', 'dados/ementas_ges_3_1.json?h=f0cdf310f425', 'dados/ementas_ges_3_2.json?h=d42fd2f8a443', 'dados/ementas_get_12_1.json?h=8942eeb34799', 'dados/ementas_get_12_2.json?h=8942eeb34799', 'dados/ementas_get_9_1.json?h=8acc63a77f50', 'dados/ementas_get_9_2.json?h=9ccd865d9dd5', 'dados/grade_gea_4_1.json?h=018ff70247b7', 'dados/grade_gea_4_2.json?h=11409dd941f3', 'dados/grade_gea_5_1.json?h=dd2c8689ea87', 'dados/grade_geb_6_2.json?h=a674f74c284a', 'dados/grade_geb_8_1.json?h=c72808705390', 'dados/grade_geb_8_2.json?h=ddf91e450538', 'dados/grade_gec_7_1.json?h=a11de90b4824', 'dados/grade_gec_7_2.json?h=73897ea1c7ac', 'dados/grade_gec_9_1.json?h=be52bb16baab', 'dados/grade_gec_9_2.json?h=6ac78033575b', 'dados/grade_gel_1_1.json?h=ba5e12d6bb27', 'dados/grade_gel_1_2.json?h=30cca9961792', 'dados/grade_gel_2_1.json?h=4c341cda0352', 'dados/grade_gel_2_2.json?h=7356931459ea', 'dados/grade_gep_1_1.json?h=1ec764c26aab', 'dados/grade_gep_1_2.json?h=44b5c6c8e8ba', 'dados/grade_gep_3_1.json?h=678acdc487bc', 'dados/grade_gep_3_2.json?h=da34035ad977', 'dados/grade_ges_1_1.json?h=392f817b5263', 'dados/grade_ges_1_2.json?h=7db5f6bcc699', 'dados/grade_ges_3_1.json?h=9a366b357f7c', 'dados/grade_ges_3_2.json?h=7c51c36d58d6', 'dados/grade_get_12_1.json?h=f6299da243d8', 'dados/grade_get_12_2.json?h=581c51e98e10', 'dados/grade_get_9_1.json?h=9ab21e48582f', 'dados/grade_get_9_2.json?h=d29157b5ee12', 'dados/horarios_2026_2.json?h=908138d1e2d7', 'dados/horarios_2027_1.json?h=64d06db9133c', 'dados/novidades.json?h=9bd91a4cc2e9', 'dados/pre_eletivas_2026.json?h=0bf7dc1ac79c'
];

// 61.4 Beta (revisão de desempenho): os dados levam ?h=<hash do conteúdo> (gerado no build). O que tem o mesmo hash no
// cache da versão anterior é copiado de lá; só o que mudou é baixado (antes eram ~2,4 MB a cada versão). Tudo é lido
// antes de gravar: se um arquivo falhar, o cache novo não fica pela metade e a instalação tenta de novo depois.
const daVersaoAnterior = async (url) => {
  if (!url.includes('?h=')) return undefined;
  for (const nome of (await caches.keys()).filter((n) => DA_EDICAO(n) && n !== CACHE)) {
    const salvo = await (await caches.open(nome)).match(url);
    if (salvo) return salvo;
  }
  return undefined;
};

self.addEventListener('install', (evento) => {
  // 38.0 Beta: cache: "reload" pega os arquivos do servidor, não os que o navegador guardou (o GitHub Pages manda
  // guardar por 10 min): sem isso, quem abria logo depois da publicação podia ficar com o gradua.js antigo no cache novo.
  evento.waitUntil((async () => {
    const respostas = await Promise.all(ARQUIVOS.map(async (url) => {
      const r = (await daVersaoAnterior(url)) || (await fetch(new Request(url, { cache: 'reload' })));
      if (!r.ok) throw new TypeError(`Não foi possível baixar ${url} (${r.status})`);
      return [url, r];
    }));
    const cache = await caches.open(CACHE);
    await Promise.all(respostas.map(([url, r]) => cache.put(url, r)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => DA_EDICAO(n) && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (evento) => {
  if (evento.request.method !== 'GET') return;
  evento.respondWith(
    caches.match(evento.request, { ignoreSearch: true }).then((salvo) => salvo || fetch(evento.request)),
  );
});
