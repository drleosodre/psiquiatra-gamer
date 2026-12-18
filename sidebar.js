/* Menu lateral de navegação, fonte única, injetado em todas as páginas de artigo.
   Ao publicar um post novo, adicionar um item no início do array POSTS abaixo. */
(function(){
  var POSTS = [
    {s:"gta-6-girlsgta", t:"Vestir Lucia entre mulheres: o r/GirlsGTA e a feminilidade como máscara", g:null, c:"cultura"},
    {s:"tga-2026-resultado", t:"GTA 6 venceu quase tudo, e mesmo assim a briga não acabou", g:null, c:"cultura"},
    {s:"tga-2026-gta-6", t:"GTA 6, o favorito: por que é tão fácil torcer contra o gigante", g:null, c:"cultura"},
    {s:"tga-2026-phantom-blade-zero", t:"Phantom Blade Zero: o herói que joga com 66 dias de vida", g:null, c:"analises"},
    {s:"tga-2026-control-resonant", t:"Control Resonant: o medo que ninguém recebeu volta sem nome", g:null, c:"analises"},
    {s:"tga-2026-007-first-light", t:"007 First Light: o que é preciso virar para merecer um número", g:null, c:"analises"},
    {s:"tga-2026-resident-evil-requiem", t:"Resident Evil Requiem e a heroína que tem medo", g:null, c:"analises"},
    {s:"tga-2026-ocarina-of-time", t:"Ocarina of Time: o remake não compete com o jogo, compete com a lembrança", g:null, c:"analises"},
    {s:"tga-2026-polemica", t:"GTA 6, Zelda e a Sony de fora: por que o The Game Awards virou guerra de torcida", g:null, c:"cultura"},
    {s:"gta-6-dia-seguinte", t:"O dia seguinte: o que sobra quando a espera pelo GTA 6 acaba", g:null, c:"conceitos"},
    {s:"gta-6-spoiler", t:"Spoiler: por que tem gente que corre atrás do final de GTA 6", g:null, c:"conceitos"},
    {s:"gta-6-gripe-feriado", t:"A "gripe do GTA": o feriado que ninguém decretou", g:null, c:"cultura"},
    {s:"gta-6-ciume", t:"Jogar GTA 6 é trair? O ciúme do videogame", g:null, c:"cultura"},
    {s:"gta-6-violencia", t:"GTA 6 vai deixar alguém violento? O que Freud diria do pânico de sempre", g:null, c:"conceitos"},
    {s:"gta-6-edicao-ultimate", t:"R$ 549,90: o que a gente compra no "a mais" do GTA 6", g:null, c:"cultura"},
    {s:"gta-6-miami-vice-city", t:"Miami vestiu Vice City: humor ou rendição?", g:null, c:"cultura"},
    {s:"gta-6-espera-fort-da", t:"Fort-da: por que esperar o GTA 6 virou um jogo", g:null, c:"cultura"},
    {s:"gta-6-raul-bautista", t:"Raul Bautista no divã: o assaltante que sempre aumenta a aposta", g:null, c:"analises"},
    {s:"gta-6-realismo-cheiro", t:"O parque natural da fantasia: por que GTA 6 copia até o cheiro", g:null, c:"conceitos"},
    {s:"gta-6-vice-city-vaidade", t:"Vice City, cidade da vaidade: ser visto para existir em GTA 6", g:null, c:"analises"},
    {s:"gta-6-florida-man", t:"Florida Man: por que a piada virou o mapa de GTA 6", g:null, c:"cultura"},
    {s:"gta-6-cal-hampton", t:"Cal Hampton e por que a gente acredita em conspiração", g:null, c:"conceitos"},
    {s:"gta-6-jason-e-lucia", t:"Jason e Lucia: em GTA 6, o romance é opcional, a cumplicidade não", g:null, c:"analises"},
    {s:"gta-6-lucia-caminos", t:"GTA 6: Lucia Caminos entre a luta do pai e o sonho da mãe", g:null, c:"analises"},
    {s:"gta-6-jason-duval", t:"Jason Duval no divã: o crime como pedido de socorro em GTA 6", g:null, c:"analises"},
    {s:"cyberpunk-2077", t:"Cyberpunk 2077: quando o outro mora dentro da sua cabeça", g:null, c:"analises"},
    {s:"loot-box-gacha", t:"Loot box e gacha: por que a caixa vicia mais que o prêmio", g:null, c:"cultura"},
    {s:"animal-crossing", t:"Por que Animal Crossing acalma: o jogo como objeto transicional", g:null, c:"analises"},
    {s:"undertale", t:"Undertale: por que matar todo mundo te deixa mal de verdade", g:null, c:"analises"},
    {s:"omori", t:"Omori e o quarto branco: quando lembrar é insuportável", g:null, c:"analises"},
    {s:"celeste", t:"Celeste: a parte de você que você não quer olhar", g:null, c:"analises"},
    {s:"sekiro", t:"Sekiro e a lei do pai: obedecer, trair e o que sobra depois", g:null, c:"analises"},
    {s:"bloodborne", t:"Bloodborne e o preço de querer saber demais", g:null, c:"analises"},
    {s:"marvels-wolverine", t:"Marvel's Wolverine: a nota chegou antes do jogo, e a decepção também", g:null, c:"analises"},
    {s:"elden-ring", t:"Elden Ring: quem decidiu que você quer ser Lorde Prístino?", g:null, c:"analises"},
    {s:"dark-souls", t:"Dark Souls e a compulsão à repetição: por que insistir em morrer", g:null, c:"analises"},
    {s:"colecionismo-vs-toc", t:"Colecionismo ou transtorno? Quando juntar jogos vira problema", g:null, c:"conceitos"},
    {s:"biblioteca-gigante-backlog", t:"Biblioteca cheia, nada pra jogar: o desejo de ter e o tédio de possuir", g:null, c:"conceitos"},
    {s:"imersao-perdida-adulto", t:"Por que não consigo mais me perder num jogo como quando era criança", g:null, c:"conceitos"},
    {s:"culpa-de-jogar-na-vida-adulta", t:"A culpa de jogar sendo adulto: será que estou perdendo tempo?", g:null, c:"conceitos"},
    {s:"platina-perfeccionismo", t:"Por que a gente precisa platinar? A psicanálise do 100%", g:null, c:"conceitos"},
    {s:"multiplayer-toxico", t:"Multiplayer tóxico: por que a gente vira outra pessoa online", g:null, c:"cultura"},
    {s:"escolhas-morais-culpa", t:"Escolhas morais nos games: culpa, reparação e a mente de Klein", g:null, c:"conceitos"},
    {s:"terror-por-que-gostamos-de-medo", t:"Por que a gente gosta de sentir medo nos jogos de terror", g:null, c:"conceitos"},
    {s:"nostalgia-jogos-retro", t:"Nostalgia dos jogos retrô: por que o passado conforta tanto", g:null, c:"conceitos"},
    {s:"por-que-amamos-o-vilao", t:"Por que a gente ama o vilão? A psicanálise do lado sombrio", g:null, c:"conceitos"},
    {s:"luto-nos-games", t:"O luto nos games: por que dói quando um personagem morre", g:null, c:"conceitos"},
    {s:"avatar-estagio-do-espelho", t:"O avatar e o espelho: por que a gente se apega ao personagem", g:null, c:"conceitos"},
    {s:"hype-frustracao", t:"Por que os jogos que a gente mais espera são os que mais decepcionam", g:null, c:"cultura"},
    {s:"personas-streamers", t:"Streamers e o eu-ideal: quem é você quando a câmera liga", g:null, c:"cultura"},
    {s:"o-olhar-no-horror", t:"Por que o monstro que te encara dá mais medo", g:null, c:"conceitos"},
    {s:"gozo-jouissance", t:"Por que a gente continua jogando o que já cansou de divertir", g:null, c:"conceitos"},
    {s:"playstation-sem-midia-fisica", t:"PlayStation sem mídia física: a angústia de não ser dono do jogo", g:"PlayStation (mídia física)", c:"cultura"},
    {s:"resident-evil", t:"Resident Evil: o horror do corpo que se recusa a morrer", g:"Resident Evil", c:"analises"},
    {s:"alan-wake", t:"Alan Wake: o escritor diante do próprio inconsciente", g:"Alan Wake", c:"analises"},
    {s:"life-is-strange", t:"Life is Strange: rebobinar o tempo é uma defesa psíquica", g:"Life is Strange", c:"analises"},
    {s:"warhammer-40000", t:"Warhammer 40.000: um império que adora um pai morto", g:"Warhammer 40.000", c:"analises"},
    {s:"gears-of-war", t:"Gears of War: a armadura viril e o luto por baixo dela", g:"Gears of War", c:"analises"},
    {s:"a-plague-tale", t:"A Plague Tale: a mãe morta e o filho marcado", g:"A Plague Tale", c:"analises"},
    {s:"bioshock", t:'BioShock: "Would you kindly" e a ilusão do livre-arbítrio', g:"BioShock", c:"analises"},
    {s:"hellblade-senua", t:"Hellblade: a psicose vista por dentro", g:"Hellblade", c:"analises"},
    {s:"red-dead-redemption-2", t:"Red Dead Redemption 2: Arthur Morgan e a redenção psíquica", g:"Red Dead Redemption 2", c:"analises"},
    {s:"god-of-war", t:"God of War: tragédia grega, Édipo e a fúria de Kratos", g:"God of War", c:"analises"},
    {s:"silent-hill-2", t:"Silent Hill 2: a culpa e o retorno do recalcado", g:"Silent Hill 2", c:"analises"},
    {s:"fomo-gta6", t:"FOMO nos games: o que o GTA 6 revela sobre o desejo", g:"GTA 6 (FOMO)", c:"cultura"},
    {s:"brutal-legend-ozzy", t:"Ozzy Osbourne nos videogames: o excesso que não se cala", g:"Brütal Legend (Ozzy)", c:"cultura"},
    {s:"samurai-e-ninja", t:"Por que amamos samurais e ninjas? A psicanálise responde", g:"Ghost of Yōtei", c:"cultura"},
    {s:"death-stranding-2", t:"Death Stranding 2: luto, trauma e depressão", g:"Death Stranding 2", c:"analises"},
    {s:"death-stranding", t:"Death Stranding: a psicanálise por trás do jogo do Kojima", g:"Death Stranding", c:"analises"},
    {s:"gta", t:"Por que o GTA é tão viciante? A psicanálise explica", g:"GTA", c:"analises"},
    {s:"the-last-of-us-2", t:"The Last of Us 2: por que a história se sabota", g:"The Last of Us 2", c:"analises"},
    {s:"the-plucky-squire", t:"The Plucky Squire: análise psicológica e significado", g:"The Plucky Squire", c:"cultura"}
  ];
  var CATS = [["analises","Análises"],["cultura","Cultura Gamer"],["conceitos","Conceitos"]];
  function esc(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
  var here = location.pathname.split("/").pop().replace(/\.html$/,"");

  function link(slug,text){
    var cur = slug===here ? ' class="cur"' : '';
    return '<a href="'+slug+'.html"'+cur+'>'+esc(text)+'</a>';
  }
  // Por jogo (A-Z)
  var jogos = POSTS.filter(function(p){return p.g;}).slice().sort(function(a,b){return a.g.toLowerCase()<b.g.toLowerCase()?-1:1;});
  var vJogo = jogos.map(function(p){return link(p.s,p.g);}).join("");
  // Por data
  var vData = POSTS.map(function(p){return link(p.s,p.t);}).join("");
  // Por categoria
  var vCat = CATS.map(function(c){
    var g = POSTS.filter(function(p){return p.c===c[0];});
    var items = g.map(function(p){return link(p.s, p.g||p.t);}).join("");
    return '<div class="arc-grp"><div class="arc-grp-h">'+esc(c[1])+' <span class="n">'+g.length+'</span></div>'+items+'</div>';
  }).join("");

  var HTML =
    '<div class="arc-side-label">Navegar por</div>'+
    '<div class="arc-tabs">'+
      '<button class="arc-tab on" data-tab="jogo">Por jogo (A–Z)</button>'+
      '<button class="arc-tab" data-tab="data">Por data</button>'+
      '<button class="arc-tab" data-tab="cat">Por categoria</button>'+
    '</div>'+
    '<nav class="arc-view on" id="sv-jogo">'+vJogo+'</nav>'+
    '<nav class="arc-view" id="sv-data">'+vData+'</nav>'+
    '<nav class="arc-view" id="sv-cat">'+vCat+'</nav>';

  function init(){
    var art = document.querySelector('article.article');
    if(!art) return;                                   // só páginas de artigo
    if(document.querySelector('.home-side')||document.querySelector('.arc-side')||document.querySelector('.site-side')) return; // home/analises já têm
    var aside = document.createElement('aside');
    aside.className = 'site-side';
    aside.innerHTML = HTML;
    var layout = document.createElement('div');
    layout.className = 'site-layout';
    art.parentNode.insertBefore(layout, art);
    layout.appendChild(aside);
    layout.appendChild(art);
    function setTab(tab){
      var btn = aside.querySelector('.arc-tab[data-tab="'+tab+'"]');
      var view = aside.querySelector('#sv-'+tab);
      if(!btn||!view) return;
      aside.querySelectorAll('.arc-tab').forEach(function(x){x.classList.remove('on');});
      aside.querySelectorAll('.arc-view').forEach(function(x){x.classList.remove('on');});
      btn.classList.add('on');
      view.classList.add('on');
    }
    aside.querySelectorAll('.arc-tab').forEach(function(b){
      b.addEventListener('click', function(){
        setTab(b.dataset.tab);
        try{localStorage.setItem('pgArcTab', b.dataset.tab);}catch(e){}
      });
    });
    try{var saved=localStorage.getItem('pgArcTab'); if(saved && saved!=='jogo') setTab(saved);}catch(e){}
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
