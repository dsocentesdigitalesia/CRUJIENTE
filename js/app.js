// =========================================================
// CRUJIENTE — lógica de la app
// =========================================================
(function(){
  'use strict';

  /* ---------------- Categorías ---------------- */
  var CATS = [
    { key:'Desayunos y Meriendas', slug:'desayunos', label:'Desayunos', cls:'cat-desayunos',
      icon:'<circle cx="12" cy="13" r="7"/><path d="M12 6V3M8 4l1 2M16 4l-1 2"/>' },
    { key:'Pollo', slug:'pollo', label:'Pollo', cls:'cat-pollo',
      icon:'<path d="M13 3c3 0 5 2 5 5 0 4-3 6-3 9a3 3 0 0 1-6 0c0-1 .5-1.7 1-2.3"/><path d="M8 14c-2 0-4-1-4-3 0-1.5 1-2.5 2.5-2.8"/>' },
    { key:'Carnes', slug:'carnes', label:'Carnes', cls:'cat-carnes',
      icon:'<path d="M7 16c-2-3-2-7 1-10 2.5-2.5 7-3 9-1 2 2 1.5 6-1 8.5-2 2-5 2.5-7 4.5-1 1-1.5 2.5-1 3.5"/><circle cx="7.5" cy="16.5" r="1.4"/>' },
    { key:'Pescados y Mariscos', slug:'pescados', label:'Pescado', cls:'cat-pescados',
      icon:'<path d="M3 12c3-4 8-6 12-4 2 1 4 2.5 6 4-2 1.5-4 3-6 4-4 2-9 0-12-4Z"/><circle cx="15" cy="10.5" r=".6" fill="currentColor"/><path d="M3 12c0-1 .5-2 1.5-2M3 12c0 1 .5 2 1.5 2"/>' },
    { key:'Papas y Guarniciones', slug:'papas', label:'Papas', cls:'cat-papas',
      icon:'<path d="M9 4c-2 0-4 2-4 5s1 4 0 6 1 5 4 5 5-2 6-4 3-2 3-5-1-6-4-7-3-1-5 0Z"/>' },
    { key:'Verduras y Vegetarianas', slug:'verduras', label:'Verduras', cls:'cat-verduras',
      icon:'<path d="M12 21c-5 0-8-4-8-9 4 0 6 1 8 3V21Z"/><path d="M12 15c0-5 3-9 8-9 0 5-1 7-3 9"/>' },
    { key:'Snacks y Picadas', slug:'snacks', label:'Picadas', cls:'cat-snacks',
      icon:'<circle cx="12" cy="12" r="8"/><path d="M9 10h.01M15 10h.01M8.5 14c1 1.3 6 1.3 7 0"/>' },
    { key:'Panes y Masas', slug:'panes', label:'Panes', cls:'cat-panes',
      icon:'<path d="M4 13c0-4 3-8 8-8s8 4 8 8-3 5-8 5-8-1-8-5Z"/><path d="M9 9c1 1 1 3 0 4M15 9c-1 1-1 3 0 4"/>' },
    { key:'Postres y Dulces', slug:'postres', label:'Postres', cls:'cat-postres',
      icon:'<path d="M5 11h14l-1.5 8h-11L5 11Z"/><path d="M12 11V6M9 8c0-2 1.5-3 3-3s3 1 3 3"/>' },
  ];
  var CAT_BY_KEY = {};
  CATS.forEach(function(c){ CAT_BY_KEY[c.key] = c; });

  function catFor(key){ return CAT_BY_KEY[key] || { slug:'otras', label:key, cls:'cat-desayunos', icon:'<circle cx="12" cy="12" r="8"/>' }; }
  function swatchSVG(catKey){
    var c = catFor(catKey);
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+c.icon+'</svg>';
  }

  /* ---------------- Estado / almacenamiento ---------------- */
  var LS_FAV = 'crujiente_favoritos';
  var LS_SHOP = 'crujiente_lista_compras';
  var LS_CHECKED = 'crujiente_lista_marcados';
  var LS_INSTALL_DISMISS = 'crujiente_install_dismiss';

  function loadJSON(key, fallback){
    try{
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    }catch(e){ return fallback; }
  }
  function saveJSON(key, val){
    try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){}
  }

  var state = {
    view: 'home',
    category: 'all',
    query: '',
    favorites: loadJSON(LS_FAV, []),
    shopping: loadJSON(LS_SHOP, {}),        // { itemText: {qty, checked, recipeTitle} }
    servingsOverride: {},                    // recipeId -> servings actual
    currentRecipeId: null,
    detailTab: 'ing',
    cook: { recipeId:null, stepIndex:0, timerInterval:null, timerSeconds:0, timerTotal:0, running:false }
  };

  var RECIPES_BY_ID = {};
  RECIPES.forEach(function(r){ RECIPES_BY_ID[r.id] = r; });

  function isFav(id){ return state.favorites.indexOf(id) !== -1; }
  function toggleFav(id){
    var idx = state.favorites.indexOf(id);
    if(idx === -1){ state.favorites.push(id); showToast('Guardada en favoritas'); }
    else { state.favorites.splice(idx,1); showToast('Quitada de favoritas'); }
    saveJSON(LS_FAV, state.favorites);
  }

  /* ---------------- Utilidades de cantidades ---------------- */
  var FRACTIONS = [ [1/4,'¼'], [1/3,'⅓'], [1/2,'½'], [2/3,'⅔'], [3/4,'¾'] ];
  function parseLeadingQty(str){
    var m = str.match(/^\s*(\d+(?:[.,]\d+)?|[¼½¾⅓⅔])(\s*-\s*(\d+(?:[.,]\d+)?))?/);
    if(!m) return null;
    function toNum(tok){
      if(tok === '¼') return 0.25;
      if(tok === '½') return 0.5;
      if(tok === '¾') return 0.75;
      if(tok === '⅓') return 1/3;
      if(tok === '⅔') return 2/3;
      return parseFloat(tok.replace(',', '.'));
    }
    var start = toNum(m[1]);
    var end = m[3] ? toNum(m[3]) : null;
    return { start:start, end:end, matchLen:m[0].length };
  }
  function formatQty(n){
    if(n <= 0) return '0';
    var rounded4 = Math.round(n*4)/4;
    for(var i=0;i<FRACTIONS.length;i++){
      if(Math.abs(rounded4 - Math.floor(rounded4) - FRACTIONS[i][0]) < 0.01 && FRACTIONS[i][0] !== 0){
        var whole = Math.floor(rounded4);
        return (whole > 0 ? whole+' ' : '') + FRACTIONS[i][1];
      }
    }
    if(Math.abs(rounded4 - Math.round(rounded4)) < 0.01) return String(Math.round(rounded4));
    return (Math.round(n*10)/10).toString();
  }
  function scaleIngredientText(text, factor){
    if(factor === 1) return text;
    var parsed = parseLeadingQty(text);
    if(!parsed) return text;
    var newStart = formatQty(parsed.start * factor);
    var rest = text.slice(parsed.matchLen);
    if(parsed.end !== null){
      var newEnd = formatQty(parsed.end * factor);
      return newStart + '-' + newEnd + rest;
    }
    return newStart + rest;
  }

  /* ---------------- Toast ---------------- */
  var toastTimeout;
  function showToast(msg){
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function(){ t.classList.remove('show'); }, 1900);
  }

  /* ---------------- Navegación entre vistas ---------------- */
  function showView(name){
    document.querySelectorAll('.view').forEach(function(v){ v.classList.remove('active'); });
    document.getElementById('view-'+name).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(function(b){
      b.classList.toggle('active', b.dataset.view === name);
    });
    state.view = name;
    document.getElementById('bottom-nav').classList.remove('hidden');
    window.scrollTo(0,0);
    if(name === 'home') renderHome();
    if(name === 'favorites') renderFavorites();
    if(name === 'shop') renderShop();
    if(name === 'more') renderMore();
  }

  document.querySelectorAll('.nav-btn').forEach(function(btn){
    btn.addEventListener('click', function(){ showView(btn.dataset.view); });
  });

  /* ---------------- Chips de categoría ---------------- */
  function renderChips(){
    var wrap = document.getElementById('category-chips');
    var html = '<button class="chip'+(state.category==='all'?' active':'')+'" data-cat="all">Todas</button>';
    CATS.forEach(function(c){
      html += '<button class="chip'+(state.category===c.key?' active':'')+'" data-cat="'+escAttr(c.key)+'">'+c.label+'</button>';
    });
    wrap.innerHTML = html;
    wrap.querySelectorAll('.chip').forEach(function(chip){
      chip.addEventListener('click', function(){
        state.category = chip.dataset.cat;
        renderChips();
        renderHome();
      });
    });
  }

  /* ---------------- Render tarjeta de receta ---------------- */
  function escHtml(s){
    return (s||'').replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; });
  }
  function escAttr(s){ return escHtml(s); }

  function dishArt(r, width){
    if(r.photo){ return '<img src="'+escAttr(r.photo)+'" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;">'; }
    var stock = DishIcons.photoFor(r, width || 500);
    if(stock){ return '<img src="'+escAttr(stock)+'" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;">'; }
    return DishIcons.svgOf(DishIcons.pickIcon(r));
  }

  function recipeCardHTML(r){
    var c = catFor(r.category);
    var favClass = isFav(r.id) ? ' is-fav' : '';
    var totalTime = (r.prepTime||0) + (r.cookTime||0);
    return (
      '<div class="recipe-card" data-id="'+r.id+'">'+
        '<div class="swatch '+c.cls+'">'+dishArt(r)+
          '<button class="fav-toggle'+favClass+'" data-fav="'+r.id+'" aria-label="Favorito">'+
            '<svg viewBox="0 0 24 24" fill="'+(isFav(r.id)?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>'+
          '</button>'+
        '</div>'+
        '<div class="info">'+
          '<div class="title">'+escHtml(r.title)+'</div>'+
          '<div class="meta">'+
            (totalTime ? '<span>⏱ '+totalTime+' min</span>' : '<span>⏱ —</span>')+
          '</div>'+
        '</div>'+
      '</div>'
    );
  }

  function attachCardEvents(container){
    container.querySelectorAll('.recipe-card').forEach(function(card){
      card.addEventListener('click', function(e){
        if(e.target.closest('.fav-toggle')) return;
        openDetail(card.dataset.id);
      });
    });
    container.querySelectorAll('.fav-toggle').forEach(function(btn){
      btn.addEventListener('click', function(e){
        e.stopPropagation();
        toggleFav(btn.dataset.fav);
        var card = btn.closest('.recipe-card');
        var isNowFav = isFav(btn.dataset.fav);
        btn.classList.toggle('is-fav', isNowFav);
        btn.querySelector('svg').setAttribute('fill', isNowFav ? 'currentColor' : 'none');
        if(state.view === 'favorites') renderFavorites();
      });
    });
  }

  /* ---------------- Home ---------------- */
  function matchesQuery(r, q){
    if(!q) return true;
    q = q.toLowerCase();
    if(r.title.toLowerCase().indexOf(q) !== -1) return true;
    for(var i=0;i<r.ingredients.length;i++){
      if(r.ingredients[i].toLowerCase().indexOf(q) !== -1) return true;
    }
    return false;
  }

  function filteredRecipes(){
    return RECIPES.filter(function(r){
      var okCat = state.category === 'all' || r.category === state.category;
      var okQuery = matchesQuery(r, state.query);
      return okCat && okQuery;
    });
  }

  function renderHome(){
    var results = filteredRecipes();
    var el = document.getElementById('home-results');
    if(results.length === 0){
      el.innerHTML = emptyStateHTML('sin resultados', 'Probá con otra palabra o elegí otra categoría.');
      return;
    }
    var title = state.query ? ('Resultados para "'+escHtml(state.query)+'"') :
                (state.category === 'all' ? 'Todas las recetas' : catFor(state.category).label);
    var html = '<div class="section-title"><h2>'+title+'</h2><span class="count">'+results.length+'</span></div>';
    html += '<div class="recipe-grid">'+results.map(recipeCardHTML).join('')+'</div>';
    el.innerHTML = html;
    attachCardEvents(el);
  }

  function emptyStateHTML(title, text){
    return '<div class="empty-state">'+
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>'+
      '<h3>'+title+'</h3><p>'+text+'</p></div>';
  }

  var searchDebounce;
  document.getElementById('search-input').addEventListener('input', function(e){
    clearTimeout(searchDebounce);
    var val = e.target.value;
    searchDebounce = setTimeout(function(){
      state.query = val.trim();
      renderHome();
    }, 150);
  });

  /* ---------------- Favoritos ---------------- */
  function renderFavorites(){
    var el = document.getElementById('favorites-scroll');
    var favs = RECIPES.filter(function(r){ return isFav(r.id); });
    if(favs.length === 0){
      el.innerHTML = emptyStateHTML('Todavía no guardaste nada', 'Tocá el corazón en cualquier receta para tenerla a mano acá.');
      return;
    }
    el.innerHTML = '<div class="recipe-grid" style="margin-top:14px;">'+favs.map(recipeCardHTML).join('')+'</div>';
    attachCardEvents(el);
  }

  /* ---------------- Lista de compras ---------------- */
  function updateShopBadge(){
    var n = Object.keys(state.shopping).length;
    var badge = document.getElementById('shop-badge');
    if(n > 0){ badge.textContent = n>99?'99+':n; badge.classList.remove('hidden'); }
    else { badge.classList.add('hidden'); }
  }

  function addRecipeToShop(r){
    var factor = getServingsFactor(r);
    r.ingredients.forEach(function(ing){
      var text = scaleIngredientText(ing, factor);
      var key = r.id + '::' + ing;
      state.shopping[key] = { text:text, checked:false, recipeTitle:r.title };
    });
    saveJSON(LS_SHOP, state.shopping);
    updateShopBadge();
    showToast('Ingredientes agregados a la lista');
  }

  function renderShop(){
    var el = document.getElementById('shop-scroll');
    var keys = Object.keys(state.shopping);
    updateShopBadge();
    if(keys.length === 0){
      el.innerHTML = emptyStateHTML('Lista vacía', 'Agregá ingredientes desde cualquier receta con el botón "A la lista".');
      return;
    }
    // agrupar por receta
    var byRecipe = {};
    keys.forEach(function(k){
      var item = state.shopping[k];
      if(!byRecipe[item.recipeTitle]) byRecipe[item.recipeTitle] = [];
      byRecipe[item.recipeTitle].push({ key:k, item:item });
    });
    var html = '<div class="shop-summary" style="margin-top:12px;"><span class="n">'+keys.length+' ingredientes</span></div>';
    Object.keys(byRecipe).forEach(function(title){
      html += '<div class="shop-group-title">'+escHtml(title)+'</div>';
      html += '<ul class="ing-list" style="padding-top:0;">';
      byRecipe[title].forEach(function(entry){
        var checked = entry.item.checked;
        html += '<li class="ing-item'+(checked?' checked':'')+'" data-key="'+escAttr(entry.key)+'">'+
                  '<span class="chk">'+(checked?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>':'')+'</span>'+
                  '<span>'+escHtml(entry.item.text)+'</span>'+
                '</li>';
      });
      html += '</ul>';
    });
    el.innerHTML = html;
    el.querySelectorAll('.ing-item').forEach(function(li){
      li.addEventListener('click', function(){
        var key = li.dataset.key;
        state.shopping[key].checked = !state.shopping[key].checked;
        saveJSON(LS_SHOP, state.shopping);
        renderShop();
      });
    });
  }

  document.getElementById('btn-clear-shop').addEventListener('click', function(){
    if(Object.keys(state.shopping).length === 0) return;
    state.shopping = {};
    saveJSON(LS_SHOP, state.shopping);
    renderShop();
    showToast('Lista vaciada');
  });
  document.getElementById('btn-shop-shortcut').addEventListener('click', function(){ showView('shop'); });

  /* ---------------- Más / acerca de ---------------- */
  function renderMore(){
    var el = document.getElementById('more-scroll');
    el.innerHTML =
      '<div style="margin-top:16px; display:flex; flex-direction:column; gap:12px;">'+
      '<div class="recipe-list-row" style="cursor:default;">'+
        '<div class="swatch cat-postres" style="width:44px;height:44px;">'+
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/></svg>'+
        '</div>'+
        '<div class="info">'+
          '<div class="title">Crujiente</div>'+
          '<div class="meta"><span>'+RECIPES.length+' recetas para freidora de aire</span></div>'+
        '</div>'+
      '</div>'+
      '<p style="padding:0 4px; color:var(--text-muted); font-size:13.5px; line-height:1.6;">'+
        'Recetas pensadas para la cocina argentina: papa, palta, zapallito, chauchas, morrón y todo lo que ya tenés en la heladera. '+
        'Guardá tus favoritas, armá tu lista de compras y cociná paso a paso con el modo cocina.'+
      '</p>'+
      '<p style="padding:0 4px; color:var(--text-faint); font-size:12px; line-height:1.6;">'+
        'Fotos de portada: banco de imágenes Unsplash (licencia de uso libre). No son fotos de estas recetas puntuales, '+
        'sino ilustrativas del tipo de plato. Créditos completos en el archivo README.'+
      '</p>'+
      '<button class="btn btn-secondary" id="btn-reset-app" style="margin:4px;">Borrar favoritos y lista de compras</button>'+
      '</div>';
    document.getElementById('btn-reset-app').addEventListener('click', function(){
      if(confirm('¿Borrar todos tus favoritos y tu lista de compras? Esta acción no se puede deshacer.')){
        state.favorites = []; state.shopping = {};
        saveJSON(LS_FAV, state.favorites); saveJSON(LS_SHOP, state.shopping);
        updateShopBadge();
        showToast('Listo, se borró todo');
      }
    });
  }

  /* ---------------- Detalle de receta ---------------- */
  function getServingsFactor(r){
    var actual = state.servingsOverride[r.id] || r.servings || 2;
    return actual / (r.servings || 2);
  }

  function openDetail(id){
    var r = RECIPES_BY_ID[id];
    if(!r) return;
    state.currentRecipeId = id;
    state.detailTab = 'ing';

    var c = catFor(r.category);
    document.getElementById('detail-hero').className = 'detail-hero ' + c.cls;
    document.getElementById('detail-cat-tag').textContent = c.label;
    document.getElementById('detail-title').textContent = r.title;
    document.getElementById('detail-prep').textContent = r.prepTime ? (r.prepTime+' min') : '–';
    document.getElementById('detail-cook').textContent = r.cookTime ? (r.cookTime+' min') : '–';

    var artEl = document.getElementById('detail-hero-art');
    var stockUrl = r.photo || DishIcons.photoFor(r, 500);
    if(stockUrl){
      artEl.className = 'detail-hero-art has-photo';
      artEl.innerHTML = '<img src="'+escAttr(stockUrl)+'" alt="" style="width:100%;height:100%;object-fit:cover;">';
    } else {
      artEl.className = 'detail-hero-art';
      artEl.innerHTML = DishIcons.svgOf(DishIcons.pickIcon(r));
    }

    var descEl = document.getElementById('detail-desc');
    if(r.description){ descEl.textContent = r.description; descEl.classList.remove('hidden'); }
    else { descEl.classList.add('hidden'); }

    if(!state.servingsOverride[id]) state.servingsOverride[id] = r.servings || 2;
    document.getElementById('detail-servings').textContent = state.servingsOverride[id];

    renderDetailTabContent();
    updateDetailFavButton();
    setDetailTab('ing');
    showView('detail-only');
  }

  function updateDetailFavButton(){
    var btn = document.getElementById('detail-fav-btn');
    var fav = isFav(state.currentRecipeId);
    btn.classList.toggle('is-fav', fav);
    btn.querySelector('svg').setAttribute('fill', fav ? 'currentColor' : 'none');
  }
  document.getElementById('detail-fav-btn').addEventListener('click', function(){
    toggleFav(state.currentRecipeId);
    updateDetailFavButton();
  });

  function renderDetailTabContent(){
    var r = RECIPES_BY_ID[state.currentRecipeId];
    var factor = getServingsFactor(r);
    var ingEl = document.getElementById('detail-ing-list');
    ingEl.innerHTML = r.ingredients.map(function(ing, i){
      var scaled = scaleIngredientText(ing, factor);
      return '<li class="ing-item" data-idx="'+i+'"><span class="chk"></span><span>'+escHtml(scaled)+'</span></li>';
    }).join('');
    ingEl.querySelectorAll('.ing-item').forEach(function(li){
      li.addEventListener('click', function(){ li.classList.toggle('checked'); });
    });

    var stepsEl = document.getElementById('detail-steps-list');
    stepsEl.innerHTML = r.steps.map(function(s, i){
      return '<li class="step-item"><span class="step-num">'+(i+1)+'</span><p>'+escHtml(s)+'</p></li>';
    }).join('');
  }

  function setDetailTab(tab){
    state.detailTab = tab;
    document.querySelectorAll('.detail-tab').forEach(function(t){ t.classList.toggle('active', t.dataset.tab === tab); });
    document.getElementById('detail-ing-list').classList.toggle('hidden', tab !== 'ing');
    document.getElementById('detail-steps-list').classList.toggle('hidden', tab !== 'steps');
  }
  document.querySelectorAll('.detail-tab').forEach(function(btn){
    btn.addEventListener('click', function(){ setDetailTab(btn.dataset.tab); });
  });

  document.getElementById('serv-minus').addEventListener('click', function(){
    var r = RECIPES_BY_ID[state.currentRecipeId];
    var v = state.servingsOverride[r.id] || r.servings;
    if(v > 1){ state.servingsOverride[r.id] = v - 1; document.getElementById('detail-servings').textContent = v-1; renderDetailTabContent(); }
  });
  document.getElementById('serv-plus').addEventListener('click', function(){
    var r = RECIPES_BY_ID[state.currentRecipeId];
    var v = state.servingsOverride[r.id] || r.servings;
    if(v < 24){ state.servingsOverride[r.id] = v + 1; document.getElementById('detail-servings').textContent = v+1; renderDetailTabContent(); }
  });

  document.getElementById('btn-add-shop').addEventListener('click', function(){
    var r = RECIPES_BY_ID[state.currentRecipeId];
    addRecipeToShop(r);
  });

  document.getElementById('btn-back-detail').addEventListener('click', function(){
    showView(state.previousView || 'home');
  });

  // showView necesita soportar 'detail-only' como pseudo-vista que no toca el nav
  var _origShowView = showView;
  showView = function(name){
    if(name === 'detail-only'){
      state.previousView = (state.view === 'detail' ? state.previousView : state.view) || 'home';
      document.querySelectorAll('.view').forEach(function(v){ v.classList.remove('active'); });
      document.getElementById('view-detail').classList.add('active');
      document.getElementById('bottom-nav').classList.add('hidden');
      state.view = 'detail';
      window.scrollTo(0,0);
      return;
    }
    _origShowView(name);
  };

  /* ---------------- Modo cocina ---------------- */
  function parseStepMinutes(text){
    var m = text.match(/(\d+)(?:\s*[-–]\s*(\d+))?\s*minuto/i);
    if(!m) return null;
    return parseInt(m[2] || m[1], 10);
  }

  function openCookMode(){
    var r = RECIPES_BY_ID[state.currentRecipeId];
    if(!r || !r.steps.length) return;
    stopTimer();
    state.cook.recipeId = r.id;
    state.cook.stepIndex = 0;
    document.getElementById('cookmode-recipe-title').textContent = r.title;
    renderCookStep();
    document.getElementById('cookmode').classList.remove('hidden');
  }
  function closeCookMode(){
    stopTimer();
    document.getElementById('cookmode').classList.add('hidden');
  }
  document.getElementById('btn-cook-mode').addEventListener('click', openCookMode);
  document.getElementById('btn-close-cookmode').addEventListener('click', closeCookMode);

  function renderCookStep(){
    var r = RECIPES_BY_ID[state.cook.recipeId];
    var i = state.cook.stepIndex;
    var total = r.steps.length;
    document.getElementById('cookmode-stepnum').textContent = 'Paso '+(i+1)+' de '+total;
    document.getElementById('cookmode-text').textContent = r.steps[i];

    var progress = document.getElementById('cookmode-progress');
    progress.innerHTML = '';
    for(var k=0;k<total;k++){
      var seg = document.createElement('div');
      seg.className = 'seg' + (k <= i ? ' done' : '');
      progress.appendChild(seg);
    }

    document.getElementById('btn-step-prev').style.visibility = i === 0 ? 'hidden' : 'visible';
    document.getElementById('btn-step-next').textContent = (i === total-1) ? 'Terminar' : 'Siguiente';

    stopTimer();
    var mins = parseStepMinutes(r.steps[i]);
    var timerBtn = document.getElementById('btn-timer-toggle');
    var dial = document.getElementById('timer-dial');
    if(mins){
      dial.classList.remove('hidden');
      timerBtn.classList.remove('hidden');
      timerBtn.textContent = 'Iniciar temporizador ('+mins+' min)';
      state.cook.timerTotal = mins*60;
      state.cook.timerSeconds = mins*60;
      state.cook.running = false;
      updateTimerDisplay();
    } else {
      dial.classList.add('hidden');
      timerBtn.classList.add('hidden');
    }
  }

  function updateTimerDisplay(){
    var s = state.cook.timerSeconds;
    var mm = Math.floor(s/60); var ss = s%60;
    document.getElementById('timer-time').textContent =
      (mm<10?'0':'')+mm+':'+(ss<10?'0':'')+ss;
    var circumference = 427; // 2*pi*68 ≈ 427.26
    var frac = state.cook.timerTotal ? (s / state.cook.timerTotal) : 0;
    document.getElementById('timer-ring-progress').setAttribute('stroke-dashoffset', String(circumference * (1-frac)));
  }

  function stopTimer(){
    if(state.cook.timerInterval){ clearInterval(state.cook.timerInterval); state.cook.timerInterval = null; }
    state.cook.running = false;
    var btn = document.getElementById('btn-timer-toggle');
    if(btn && state.cook.timerTotal) btn.textContent = 'Iniciar temporizador ('+Math.round(state.cook.timerTotal/60)+' min)';
  }

  document.getElementById('btn-timer-toggle').addEventListener('click', function(){
    if(state.cook.running){
      stopTimer();
      return;
    }
    state.cook.running = true;
    this.textContent = 'Pausar';
    var self = this;
    state.cook.timerInterval = setInterval(function(){
      state.cook.timerSeconds--;
      updateTimerDisplay();
      if(state.cook.timerSeconds <= 0){
        clearInterval(state.cook.timerInterval);
        state.cook.timerInterval = null;
        state.cook.running = false;
        showToast('¡Temporizador terminado!');
        if(navigator.vibrate) navigator.vibrate([200,100,200]);
        self.textContent = 'Iniciar temporizador ('+Math.round(state.cook.timerTotal/60)+' min)';
      }
    }, 1000);
  });

  document.getElementById('btn-step-prev').addEventListener('click', function(){
    if(state.cook.stepIndex > 0){ state.cook.stepIndex--; renderCookStep(); }
  });
  document.getElementById('btn-step-next').addEventListener('click', function(){
    var r = RECIPES_BY_ID[state.cook.recipeId];
    if(state.cook.stepIndex < r.steps.length - 1){
      state.cook.stepIndex++; renderCookStep();
    } else {
      showToast('¡Buen provecho! 🍽️');
      closeCookMode();
    }
  });

  /* ---------------- Instalación PWA ---------------- */
  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault();
    deferredPrompt = e;
    if(!loadJSON(LS_INSTALL_DISMISS, false)){
      document.getElementById('install-banner').classList.remove('hidden');
    }
  });
  document.getElementById('btn-install').addEventListener('click', function(){
    if(deferredPrompt){
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function(){ deferredPrompt = null; });
    }
    document.getElementById('install-banner').classList.add('hidden');
  });
  document.getElementById('btn-install-dismiss').addEventListener('click', function(){
    document.getElementById('install-banner').classList.add('hidden');
    saveJSON(LS_INSTALL_DISMISS, true);
  });

  /* ---------------- Service worker ---------------- */
  if('serviceWorker' in navigator){
    window.addEventListener('load', function(){
      navigator.serviceWorker.register('sw.js').catch(function(){});
    });
  }

  /* ---------------- Init ---------------- */
  renderChips();
  renderHome();
  updateShopBadge();

})();
