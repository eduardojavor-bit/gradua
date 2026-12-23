// Guarda o app e as grades no aparelho para funcionar sem internet. O nome do cache muda a cada
// versão (gerado no build): a versão nova substitui a antiga na próxima vez que o app abrir.
// 54.0 Beta (skill edicoes-lite-completa): a Gradua Lite fica no mesmo site (.../gradua/lite/) e os caches são do site
// inteiro: cada edição tem o seu prefixo e só apaga os seus (a completa continua com 'gradua-', das versões antigas).
const PREFIXO = 'gradua-lite-';
// 73.1 Beta: e o código do app (hash do gradua.js e do estilos.css, posto no fim do build): publicar de novo a mesma versão
// com uma correção também chega a quem já tinha o app.
const CACHE = PREFIXO + '75.2 Beta 390c9fde';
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
  'dados/inatel/calendario.json?h=039888b67712', 'dados/inatel/cursos.json?h=d761eeca44fe', 'dados/inatel/ementas_gea_4_1.json?h=e8e500ff1be0', 'dados/inatel/ementas_gea_4_2.json?h=da87ecdf88d6', 'dados/inatel/ementas_gea_5_1.json?h=fdba7e54c46f', 'dados/inatel/ementas_geb_6_2.json?h=e961bfdd1033', 'dados/inatel/ementas_geb_8_1.json?h=b5e3387c6221', 'dados/inatel/ementas_geb_8_2.json?h=b5e3387c6221', 'dados/inatel/ementas_gec_7_1.json?h=77d4d91c358f', 'dados/inatel/ementas_gec_7_2.json?h=5510e42057d2', 'dados/inatel/ementas_gec_9_1.json?h=dae8b7a66d0e', 'dados/inatel/ementas_gec_9_2.json?h=dae8b7a66d0e', 'dados/inatel/ementas_gel_1_1.json?h=9e68c6a3ba0b', 'dados/inatel/ementas_gel_1_2.json?h=9e68c6a3ba0b', 'dados/inatel/ementas_gel_2_1.json?h=3ebfc565b754', 'dados/inatel/ementas_gel_2_2.json?h=3ebfc565b754', 'dados/inatel/ementas_gep_1_1.json?h=d7cd92da5ca2', 'dados/inatel/ementas_gep_1_2.json?h=d7cd92da5ca2', 'dados/inatel/ementas_gep_3_1.json?h=5ada1944b978', 'dados/inatel/ementas_gep_3_2.json?h=5ada1944b978', 'dados/inatel/ementas_ges_1_1.json?h=4663c61ab84c', 'dados/inatel/ementas_ges_1_2.json?h=4663c61ab84c', 'dados/inatel/ementas_ges_3_1.json?h=f0cdf310f425', 'dados/inatel/ementas_ges_3_2.json?h=d42fd2f8a443', 'dados/inatel/ementas_get_12_1.json?h=8942eeb34799', 'dados/inatel/ementas_get_12_2.json?h=8942eeb34799', 'dados/inatel/ementas_get_9_1.json?h=8acc63a77f50', 'dados/inatel/ementas_get_9_2.json?h=9ccd865d9dd5', 'dados/inatel/fetin.json?h=3ce8a2644cb8', 'dados/inatel/grade_gea_4_1.json?h=018ff70247b7', 'dados/inatel/grade_gea_4_2.json?h=11409dd941f3', 'dados/inatel/grade_gea_5_1.json?h=dd2c8689ea87', 'dados/inatel/grade_geb_6_2.json?h=a674f74c284a', 'dados/inatel/grade_geb_8_1.json?h=c72808705390', 'dados/inatel/grade_geb_8_2.json?h=ddf91e450538', 'dados/inatel/grade_gec_7_1.json?h=a11de90b4824', 'dados/inatel/grade_gec_7_2.json?h=73897ea1c7ac', 'dados/inatel/grade_gec_9_1.json?h=be52bb16baab', 'dados/inatel/grade_gec_9_2.json?h=6ac78033575b', 'dados/inatel/grade_gel_1_1.json?h=ba5e12d6bb27', 'dados/inatel/grade_gel_1_2.json?h=30cca9961792', 'dados/inatel/grade_gel_2_1.json?h=4c341cda0352', 'dados/inatel/grade_gel_2_2.json?h=7356931459ea', 'dados/inatel/grade_gep_1_1.json?h=1ec764c26aab', 'dados/inatel/grade_gep_1_2.json?h=44b5c6c8e8ba', 'dados/inatel/grade_gep_3_1.json?h=678acdc487bc', 'dados/inatel/grade_gep_3_2.json?h=da34035ad977', 'dados/inatel/grade_ges_1_1.json?h=392f817b5263', 'dados/inatel/grade_ges_1_2.json?h=7db5f6bcc699', 'dados/inatel/grade_ges_3_1.json?h=9a366b357f7c', 'dados/inatel/grade_ges_3_2.json?h=7c51c36d58d6', 'dados/inatel/grade_get_12_1.json?h=f6299da243d8', 'dados/inatel/grade_get_12_2.json?h=581c51e98e10', 'dados/inatel/grade_get_9_1.json?h=9ab21e48582f', 'dados/inatel/grade_get_9_2.json?h=d29157b5ee12', 'dados/inatel/horarios_2026_2.json?h=908138d1e2d7', 'dados/inatel/horarios_2027_1.json?h=64d06db9133c', 'dados/inatel/planos_de_ensino.json?h=61d54c13aaf1', 'dados/inatel/prazos.json?h=b670672dae89', 'dados/inatel/pre_eletivas_2026.json?h=0bf7dc1ac79c', 'dados/inatel/siglas.json?h=99d3759bc1f6', 'dados/instituicoes.json?h=847a4a7e9155', 'dados/manifesto.json?h=35357911185a', 'dados/novidades.json?h=a3d36b80176d', 'dados/unifei/calendario.json?h=6af42b6c8c8f', 'dados/unifei/cursos.json?h=e0fc48685851', 'dados/unifei/ementas_adm_2020.json?h=e2c7b58a8afd', 'dados/unifei/ementas_bli_2023.json?h=df73b87958e4', 'dados/unifei/ementas_cat_2023.json?h=e1f195692431', 'dados/unifei/ementas_ccoi_2026.json?h=c97600627388', 'dados/unifei/ementas_cda_2026.json?h=49aeed1550c7', 'dados/unifei/ementas_civi_2027.json?h=6042fc48b1bf', 'dados/unifei/ementas_ctco_2022.json?h=761104746cbe', 'dados/unifei/ementas_dsg_2025.json?h=240ce4f781ac', 'dados/unifei/ementas_eam_2023.json?h=b6c63c662294', 'dados/unifei/ementas_eami_2023.json?h=473593e6826c', 'dados/unifei/ementas_ebp_2023.json?h=ad57bff11592', 'dados/unifei/ementas_eca_2022.json?h=5506956b9572', 'dados/unifei/ementas_ecai_2023.json?h=50a7c1165a99', 'dados/unifei/ementas_eci_2023.json?h=027db97a62ae', 'dados/unifei/ementas_eco_2026.json?h=cb4f79aac7b5', 'dados/unifei/ementas_ecoi_2023.json?h=711554921ee7', 'dados/unifei/ementas_eel_2023.json?h=234ae6e24d73', 'dados/unifei/ementas_eeli_2023.json?h=09325fe4ec03', 'dados/unifei/ementas_een_2023.json?h=483d22924046', 'dados/unifei/ementas_ehd_2023.json?h=84771acb08b1', 'dados/unifei/ementas_elt_2026.json?h=e75b3a507de1', 'dados/unifei/ementas_ema_2023.json?h=56b927866412', 'dados/unifei/ementas_emb_2023.json?h=df12ddd68473', 'dados/unifei/ementas_eme_2023.json?h=67865aea7d9a', 'dados/unifei/ementas_emei_2023.json?h=139ecb07b187', 'dados/unifei/ementas_emt_2023.json?h=111bb4c5d21c', 'dados/unifei/ementas_emti_2023.json?h=8e92c891dbcd', 'dados/unifei/ementas_epr_2027.json?h=5374a242243e', 'dados/unifei/ementas_epri_2023.json?h=15c87e9c70f5', 'dados/unifei/ementas_eqi_2023.json?h=411926a67be8', 'dados/unifei/ementas_ess_2023.json?h=e7c74322e5d6', 'dados/unifei/ementas_fba_2023.json?h=3cb8fbcd8a65', 'dados/unifei/ementas_fli_2022.json?h=d69dc5318316', 'dados/unifei/ementas_mat_2021.json?h=2e2e60d4ca50', 'dados/unifei/ementas_mli_2023.json?h=942da14ba4f8', 'dados/unifei/ementas_mteci_2025.json?h=99c798a0c2af', 'dados/unifei/ementas_qba_2023.json?h=8b97ce08f92a', 'dados/unifei/ementas_qli_2023.json?h=02843dbc1524', 'dados/unifei/ementas_sin_2022.json?h=457ae04db04f', 'dados/unifei/fetin.json?h=bfc9893572fc', 'dados/unifei/grade_adm_2020.json?h=4bb56ce39fc8', 'dados/unifei/grade_bli_2023.json?h=7ee3da1e1e8b', 'dados/unifei/grade_cat_2023.json?h=2a60f170fb15', 'dados/unifei/grade_ccoi_2026.json?h=d801786036d8', 'dados/unifei/grade_cda_2026.json?h=e11ac0c0f160', 'dados/unifei/grade_civi_2027.json?h=a6e043c8b6db', 'dados/unifei/grade_ctco_2022.json?h=0fadeeb5244d', 'dados/unifei/grade_dsg_2025.json?h=8abb1d2469fe', 'dados/unifei/grade_eam_2023.json?h=4811345f9570', 'dados/unifei/grade_eami_2023.json?h=051650cb1815', 'dados/unifei/grade_ebp_2023.json?h=5037893a4dd7', 'dados/unifei/grade_eca_2022.json?h=cdc13e1c3f0a', 'dados/unifei/grade_ecai_2023.json?h=65f0af117b37', 'dados/unifei/grade_eci_2023.json?h=ee154e1c77f1', 'dados/unifei/grade_eco_2026.json?h=8a6df399d4ff', 'dados/unifei/grade_ecoi_2023.json?h=30b52f764e37', 'dados/unifei/grade_eel_2023.json?h=d37b245ad261', 'dados/unifei/grade_eeli_2023.json?h=7af6b5c3c567', 'dados/unifei/grade_een_2023.json?h=d634fa9311f1', 'dados/unifei/grade_ehd_2023.json?h=1bfb04224c4e', 'dados/unifei/grade_elt_2026.json?h=b52bc3df4b92', 'dados/unifei/grade_ema_2023.json?h=5c4f3ffdc25d', 'dados/unifei/grade_emb_2023.json?h=9afa056ac2b1', 'dados/unifei/grade_eme_2023.json?h=0049810c6bd4', 'dados/unifei/grade_emei_2023.json?h=ff60394e661c', 'dados/unifei/grade_emt_2023.json?h=cd6d80b29c63', 'dados/unifei/grade_emti_2023.json?h=e615e1154c22', 'dados/unifei/grade_epr_2027.json?h=863894b38d7f', 'dados/unifei/grade_epri_2023.json?h=0a15fe4b2745', 'dados/unifei/grade_eqi_2023.json?h=2740e19c99b7', 'dados/unifei/grade_ess_2023.json?h=f9a86deeec45', 'dados/unifei/grade_fba_2023.json?h=650c5a6ab3d0', 'dados/unifei/grade_fli_2022.json?h=e676f6701861', 'dados/unifei/grade_mat_2021.json?h=5a61b844bb23', 'dados/unifei/grade_mli_2023.json?h=272a04f49a68', 'dados/unifei/grade_mteci_2025.json?h=e70ab3276660', 'dados/unifei/grade_qba_2023.json?h=74539ba92d3e', 'dados/unifei/grade_qli_2023.json?h=2529bd1eb298', 'dados/unifei/grade_sin_2022.json?h=6b1c0bf5fe3a', 'dados/unifei/grade_sin_2026.json?h=b671d9727f2b', 'dados/unifei/planos_de_ensino.json?h=5eff31f467a9', 'dados/unifei/prazos.json?h=238e57b9c12b', 'dados/unifei/siglas.json?h=1ba531760d03', 'dados/unifei/turmas_2027_1.json?h=baa5a081d1ed'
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
