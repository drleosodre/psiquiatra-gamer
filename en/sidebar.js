/* Side navigation menu, single source, injected on every article page (English).
   When publishing a new post, add an item to the top of the POSTS array below. */
(function(){
  var POSTS = [
    {s:"gta-6-girlsgta", t:"Dressing Lucia among women: r/GirlsGTA and womanliness as a masquerade", g:null, c:"cultura"},
    {s:"tga-2026-resultado", t:"GTA 6 won almost everything, and the fight still didn't end", g:null, c:"cultura"},
    {s:"tga-2026-gta-6", t:"GTA 6, the favorite: why it's so easy to root against the giant", g:null, c:"cultura"},
    {s:"tga-2026-phantom-blade-zero", t:"Phantom Blade Zero: the hero who plays with 66 days to live", g:null, c:"analises"},
    {s:"tga-2026-control-resonant", t:"Control Resonant: the fear no one received comes back nameless", g:null, c:"analises"},
    {s:"tga-2026-007-first-light", t:"007 First Light: what you have to become to earn a number", g:null, c:"analises"},
    {s:"tga-2026-resident-evil-requiem", t:"Resident Evil Requiem and the heroine who is afraid", g:null, c:"analises"},
    {s:"tga-2026-ocarina-of-time", t:"Ocarina of Time: the remake isn't up against the game, it's up against the memory", g:null, c:"analises"},
    {s:"tga-2026-polemica", t:"GTA 6, Zelda and no Sony: why The Game Awards turned into a fan war", g:null, c:"cultura"},
    {s:"gta-6-dia-seguinte", t:"The day after: what's left when the wait for GTA 6 is over", g:null, c:"conceitos"},
    {s:"gta-6-spoiler", t:"Spoilers: why some people chase the ending of GTA 6", g:null, c:"conceitos"},
    {s:"gta-6-gripe-feriado", t:"The "GTA flu": the holiday nobody declared", g:null, c:"cultura"},
    {s:"gta-6-ciume", t:"Is playing GTA 6 cheating? Jealousy of the video game", g:null, c:"cultura"},
    {s:"gta-6-violencia", t:"Will GTA 6 make anyone violent? What Freud would say about the usual panic", g:null, c:"conceitos"},
    {s:"gta-6-edicao-ultimate", t:"The $100 edition: what we buy in the "extra" of GTA 6", g:null, c:"cultura"},
    {s:"gta-6-miami-vice-city", t:"Miami dressed up as Vice City: humor or surrender?", g:null, c:"cultura"},
    {s:"gta-6-espera-fort-da", t:"Fort/da: why waiting for GTA 6 became a game", g:null, c:"cultura"},
    {s:"gta-6-raul-bautista", t:"Raul Bautista on the couch: the robber who always raises the stakes", g:null, c:"analises"},
    {s:"gta-6-realismo-cheiro", t:"The nature reserve of phantasy: why GTA 6 copies even the smell", g:null, c:"conceitos"},
    {s:"gta-6-vice-city-vaidade", t:"Vice City, city of vanity: being seen to exist in GTA 6", g:null, c:"analises"},
    {s:"gta-6-florida-man", t:"Florida Man: why the joke became the map of GTA 6", g:null, c:"cultura"},
    {s:"gta-6-cal-hampton", t:"Cal Hampton and why we believe in conspiracies", g:null, c:"conceitos"},
    {s:"gta-6-jason-e-lucia", t:"Jason and Lucia: in GTA 6, romance is optional, complicity is not", g:null, c:"analises"},
    {s:"gta-6-lucia-caminos", t:"GTA 6: Lucia Caminos between her father's fight and her mother's dream", g:null, c:"analises"},
    {s:"gta-6-jason-duval", t:"Jason Duval on the couch: crime as a call for help in GTA 6", g:null, c:"analises"},
    {s:"cyberpunk-2077", t:"Cyberpunk 2077: when the other lives inside your head", g:null, c:"analises"},
    {s:"loot-box-gacha", t:"Loot boxes and gacha: why the box hooks you more than the prize", g:null, c:"cultura"},
    {s:"animal-crossing", t:"Why Animal Crossing calms you down: the game as a transitional object", g:null, c:"analises"},
    {s:"undertale", t:"Undertale: why killing everyone actually makes you feel bad", g:null, c:"analises"},
    {s:"omori", t:"Omori and the white room: when remembering is unbearable", g:null, c:"analises"},
    {s:"celeste", t:"Celeste: the part of yourself you would rather not look at", g:null, c:"analises"},
    {s:"sekiro", t:"Sekiro and the law of the father: obey, betray, and what remains", g:null, c:"analises"},
    {s:"bloodborne", t:"Bloodborne and the price of wanting to know too much", g:null, c:"analises"},
    {s:"marvels-wolverine", t:"Marvel's Wolverine: the score arrived before the game, and so did the disappointment", g:null, c:"analises"},
    {s:"elden-ring", t:"Elden Ring: who decided you want to be Elden Lord?", g:null, c:"analises"},
    {s:"dark-souls", t:"Dark Souls and the compulsion to repeat: why we insist on dying", g:null, c:"analises"},
    {s:"colecionismo-vs-toc", t:"Collecting or disorder? When hoarding games becomes a problem", g:null, c:"conceitos"},
    {s:"biblioteca-gigante-backlog", t:"Full library, nothing to play: the desire to own and the boredom of having", g:null, c:"conceitos"},
    {s:"imersao-perdida-adulto", t:"Why can't I lose myself in a game like I did as a kid?", g:null, c:"conceitos"},
    {s:"culpa-de-jogar-na-vida-adulta", t:"The guilt of gaming as an adult: am I wasting my time?", g:null, c:"conceitos"},
    {s:"platina-perfeccionismo", t:"Why do we need to platinum? The psychoanalysis of 100%", g:null, c:"conceitos"},
    {s:"multiplayer-toxico", t:"Toxic multiplayer: why we become someone else online", g:null, c:"cultura"},
    {s:"escolhas-morais-culpa", t:"Moral choices in games: guilt, reparation, and Klein's mind", g:null, c:"conceitos"},
    {s:"terror-por-que-gostamos-de-medo", t:"Why we like to feel afraid in horror games", g:null, c:"conceitos"},
    {s:"nostalgia-jogos-retro", t:"Retro-game nostalgia: why the past is such a comfort", g:null, c:"conceitos"},
    {s:"por-que-amamos-o-vilao", t:"Why do we love the villain? The psychoanalysis of the dark side", g:null, c:"conceitos"},
    {s:"luto-nos-games", t:"Grief in games: why it hurts when a character dies", g:null, c:"conceitos"},
    {s:"avatar-estagio-do-espelho", t:"The avatar and the mirror: why we get attached to the character", g:null, c:"conceitos"},
    {s:"hype-frustracao", t:"Why the games we hype the most are the ones that disappoint us most", g:null, c:"cultura"},
    {s:"personas-streamers", t:"Streamers and the ego-ideal: who are you when the camera turns on", g:null, c:"cultura"},
    {s:"o-olhar-no-horror", t:"Why the monster that stares back scares you more", g:null, c:"conceitos"},
    {s:"gozo-jouissance", t:"Why we keep playing what stopped being fun", g:null, c:"conceitos"},
    {s:"playstation-sem-midia-fisica", t:"PlayStation without physical media: the dread of not owning your game", g:"PlayStation (physical media)", c:"cultura"},
    {s:"resident-evil", t:"Resident Evil: the horror of a body that refuses to die", g:"Resident Evil", c:"analises"},
    {s:"alan-wake", t:"Alan Wake: the writer facing his own unconscious", g:"Alan Wake", c:"analises"},
    {s:"life-is-strange", t:"Life is Strange: rewinding time is a psychic defense", g:"Life is Strange", c:"analises"},
    {s:"warhammer-40000", t:"Warhammer 40,000: an empire that worships a dead father", g:"Warhammer 40,000", c:"analises"},
    {s:"gears-of-war", t:"Gears of War: the manly armor and the grief beneath it", g:"Gears of War", c:"analises"},
    {s:"a-plague-tale", t:"A Plague Tale: the dead mother and the marked child", g:"A Plague Tale", c:"analises"},
    {s:"bioshock", t:'BioShock: "Would you kindly" and the illusion of free will', g:"BioShock", c:"analises"},
    {s:"hellblade-senua", t:"Hellblade: psychosis seen from the inside", g:"Hellblade", c:"analises"},
    {s:"red-dead-redemption-2", t:"Red Dead Redemption 2: Arthur Morgan and psychic redemption", g:"Red Dead Redemption 2", c:"analises"},
    {s:"god-of-war", t:"God of War: Greek tragedy, Oedipus and Kratos's rage", g:"God of War", c:"analises"},
    {s:"silent-hill-2", t:"Silent Hill 2: guilt and the return of the repressed", g:"Silent Hill 2", c:"analises"},
    {s:"fomo-gta6", t:"FOMO in gaming: what GTA 6 reveals about desire", g:"GTA 6 (FOMO)", c:"cultura"},
    {s:"brutal-legend-ozzy", t:"Ozzy Osbourne in video games: the excess that won't be silenced", g:"Brütal Legend (Ozzy)", c:"cultura"},
    {s:"samurai-e-ninja", t:"Why do we love samurai and ninja? Psychoanalysis answers", g:"Ghost of Yōtei", c:"cultura"},
    {s:"death-stranding-2", t:"Death Stranding 2: grief, trauma and depression", g:"Death Stranding 2", c:"analises"},
    {s:"death-stranding", t:"Death Stranding: the psychoanalysis behind Kojima's game", g:"Death Stranding", c:"analises"},
    {s:"gta", t:"Why is GTA so addictive? Psychoanalysis explains", g:"GTA", c:"analises"},
    {s:"the-last-of-us-2", t:"The Last of Us 2: why the story sabotages itself", g:"The Last of Us 2", c:"analises"},
    {s:"the-plucky-squire", t:"The Plucky Squire: psychological analysis and meaning", g:"The Plucky Squire", c:"cultura"}
  ];
  var CATS = [["analises","Analyses"],["cultura","Gaming Culture"],["conceitos","Concepts"]];
  function esc(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
  var here = location.pathname.split("/").pop().replace(/\.html$/,"");

  function link(slug,text){
    var cur = slug===here ? ' class="cur"' : '';
    return '<a href="'+slug+'.html"'+cur+'>'+esc(text)+'</a>';
  }
  // By game (A-Z)
  var jogos = POSTS.filter(function(p){return p.g;}).slice().sort(function(a,b){return a.g.toLowerCase()<b.g.toLowerCase()?-1:1;});
  var vJogo = jogos.map(function(p){return link(p.s,p.g);}).join("");
  // By date
  var vData = POSTS.map(function(p){return link(p.s,p.t);}).join("");
  // By category
  var vCat = CATS.map(function(c){
    var g = POSTS.filter(function(p){return p.c===c[0];});
    var items = g.map(function(p){return link(p.s, p.g||p.t);}).join("");
    return '<div class="arc-grp"><div class="arc-grp-h">'+esc(c[1])+' <span class="n">'+g.length+'</span></div>'+items+'</div>';
  }).join("");

  var HTML =
    '<div class="arc-side-label">Browse by</div>'+
    '<div class="arc-tabs">'+
      '<button class="arc-tab on" data-tab="jogo">By game (A–Z)</button>'+
      '<button class="arc-tab" data-tab="data">By date</button>'+
      '<button class="arc-tab" data-tab="cat">By category</button>'+
    '</div>'+
    '<nav class="arc-view on" id="sv-jogo">'+vJogo+'</nav>'+
    '<nav class="arc-view" id="sv-data">'+vData+'</nav>'+
    '<nav class="arc-view" id="sv-cat">'+vCat+'</nav>';

  function init(){
    var art = document.querySelector('article.article');
    if(!art) return;                                   // article pages only
    if(document.querySelector('.home-side')||document.querySelector('.arc-side')||document.querySelector('.site-side')) return; // home/analises already have it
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
