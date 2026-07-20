// =========================================================
// CRUJIENTE — ilustraciones de plato (arte vectorial propio)
// Cada receta usa el ícono de plato más afín a su nombre,
// no una foto. Ilustraciones 100% originales, sin derechos
// de terceros, pensadas para reemplazarse por fotos reales
// el día que existan (ver campo `photo` en data.js).
// =========================================================
(function(global){
  'use strict';

  function plate(fill){
    return '<ellipse cx="32" cy="50" rx="20" ry="4.2" fill="'+(fill||'rgba(0,0,0,0.22)')+'"/>';
  }
  function steam(x){
    x = x || 32;
    return '<path d="M'+(x-6)+' 12c-2-3 1-4-1-7M'+x+' 10c-2-3 1-4-1-7M'+(x+6)+' 12c-2-3 1-4-1-7" '+
           'stroke="rgba(255,247,230,0.55)" stroke-width="2" stroke-linecap="round" fill="none"/>';
  }
  function wrap(inner){ return inner; }

  // Paleta de apoyo para detalles (no depende de --vars para que funcione en <img> si hiciera falta)
  var G = '#E3A438',   // dorado / crocante
      GD = '#B9812B',  // dorado sombra
      C = '#D6532E',   // chile / acento cálido
      SG = '#8BA888',  // verde salvia
      SGD = '#5F7A5C', // verde sombra
      CR = '#F3ECDD',  // crema
      BR = '#8A5A3A',  // marrón tostado
      BRD = '#6B4128'; // marrón sombra

  var ICONS = {

    /* ---------- Desayunos y Meriendas ---------- */
    huevo: plate()+steam()+
      '<ellipse cx="32" cy="34" rx="17" ry="11" fill="'+CR+'" opacity=".95"/>'+
      '<circle cx="32" cy="34" r="7" fill="'+G+'"/><circle cx="29" cy="31" r="2" fill="#fff" opacity=".6"/>',

    tostada: plate()+
      '<rect x="14" y="20" width="36" height="22" rx="5" fill="'+BR+'"/>'+
      '<rect x="18" y="24" width="28" height="14" rx="3" fill="'+G+'"/>'+
      '<ellipse cx="32" cy="30" rx="10" ry="5" fill="'+SG+'"/>'+
      '<circle cx="27" cy="29" r="1.6" fill="'+CR+'" opacity=".7"/><circle cx="36" cy="31" r="1.6" fill="'+CR+'" opacity=".7"/>',

    waffle: plate()+steam()+
      '<rect x="13" y="18" width="38" height="26" rx="6" fill="'+G+'"/>'+
      '<path d="M13 24h38M13 31h38M13 38h38M21 18v26M29 18v26M37 18v26M45 18v26" stroke="'+GD+'" stroke-width="2"/>'+
      '<circle cx="32" cy="16" r="3" fill="'+C+'"/>',

    muffin: plate()+steam()+
      '<path d="M16 30c0-5 3-8 16-8s16 3 16 8-4 4-16 4-16 1-16-4Z" fill="'+BR+'"/>'+
      '<path d="M18 34c1 6 4 10 14 10s13-4 14-10" fill="'+G+'"/>'+
      '<circle cx="26" cy="26" r="1.6" fill="'+C+'"/><circle cx="36" cy="24" r="1.6" fill="'+C+'"/><circle cx="32" cy="29" r="1.6" fill="'+C+'"/>',

    granola: plate()+
      '<ellipse cx="32" cy="34" rx="18" ry="10" fill="'+CR+'"/>'+
      '<circle cx="24" cy="31" r="2.2" fill="'+BR+'"/><circle cx="31" cy="35" r="2" fill="'+G+'"/>'+
      '<circle cx="38" cy="30" r="2.2" fill="'+BRD+'"/><circle cx="35" cy="38" r="1.8" fill="'+C+'"/><circle cx="27" cy="37" r="1.6" fill="'+G+'"/>',

    /* ---------- Pollo ---------- */
    'pollo-entero': plate()+steam()+
      '<path d="M32 14c9 0 13 7 12 14-1 8-6 10-6 15a6 6 0 0 1-12 0c0-5-5-7-6-15-1-7 3-14 12-14Z" fill="'+G+'"/>'+
      '<path d="M24 16c-3 0-5 2-5 5" stroke="'+GD+'" stroke-width="2.4" fill="none" stroke-linecap="round"/>'+
      '<path d="M40 16c3 0 5 2 5 5" stroke="'+GD+'" stroke-width="2.4" fill="none" stroke-linecap="round"/>',

    alitas: plate()+
      '<path d="M20 20c6-3 10 0 11 6 1 5-2 8-2 13a3 3 0 0 1-6 0c0-4-2-6-4-9-2-4-2-8 1-10Z" fill="'+G+'"/>'+
      '<path d="M44 20c-6-3-10 0-11 6-1 5 2 8 2 13a3 3 0 0 0 6 0c0-4 2-6 4-9 2-4 2-8-1-10Z" fill="'+GD+'"/>',

    'nuggets-pollo': plate()+
      '<ellipse cx="24" cy="28" rx="8" ry="6" fill="'+G+'" transform="rotate(-12 24 28)"/>'+
      '<ellipse cx="38" cy="26" rx="7.5" ry="6" fill="'+GD+'" transform="rotate(10 38 26)"/>'+
      '<ellipse cx="30" cy="38" rx="8" ry="6" fill="'+G+'" transform="rotate(6 30 38)"/>'+
      '<circle cx="22" cy="26" r=".9" fill="#fff" opacity=".5"/>',

    /* ---------- Carnes ---------- */
    bife: plate()+steam()+
      '<path d="M16 32c0-8 8-14 17-13 8 1 13 6 14 12 1 7-5 11-14 12-10 1-17-4-17-11Z" fill="'+BR+'"/>'+
      '<path d="M22 27c4-2 9-2 13 1M20 33c5-2 12-2 17 1" stroke="'+BRD+'" stroke-width="2" fill="none" stroke-linecap="round"/>',

    albondiga: plate()+steam()+
      '<circle cx="24" cy="32" r="9" fill="'+BR+'"/><circle cx="39" cy="30" r="7.5" fill="'+BRD+'"/><circle cx="31" cy="40" r="7" fill="'+BR+'"/>'+
      '<path d="M16 34c4 4 26 4 32-2" stroke="'+C+'" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>',

    hamburguesa: plate()+
      '<path d="M15 26c0-5 8-9 17-9s17 4 17 9H15Z" fill="'+BR+'"/>'+
      '<rect x="15" y="27" width="34" height="4" fill="'+SG+'"/>'+
      '<rect x="15" y="32" width="34" height="6" rx="1" fill="'+BRD+'"/>'+
      '<rect x="15" y="39" width="34" height="4" fill="'+G+'"/>'+
      '<path d="M15 43c0 2 8 3 17 3s17-1 17-3H15Z" fill="'+BR+'"/>'+
      '<circle cx="22" cy="24" r=".9" fill="#fff" opacity=".7"/><circle cx="30" cy="22" r=".9" fill="#fff" opacity=".7"/><circle cx="38" cy="24" r=".9" fill="#fff" opacity=".7"/>',

    brocheta: plate()+
      '<line x1="12" y1="30" x2="52" y2="30" stroke="'+BRD+'" stroke-width="2.4" stroke-linecap="round"/>'+
      '<rect x="17" y="23" width="10" height="14" rx="3" fill="'+BR+'"/>'+
      '<rect x="29" y="23" width="9" height="14" rx="4" fill="'+C+'"/>'+
      '<rect x="40" y="23" width="10" height="14" rx="3" fill="'+SG+'"/>',

    /* ---------- Pescados y Mariscos ---------- */
    'pescado-entero': plate()+
      '<path d="M12 32c6-8 16-11 24-8 4 1.5 7 4 10 8-3 4-6 6.5-10 8-8 3-18 0-24-8Z" fill="'+SG+'"/>'+
      '<path d="M46 32l6-5v10l-6-5Z" fill="'+SGD+'"/>'+
      '<circle cx="20" cy="30" r="1.6" fill="#1E1712"/>'+
      '<path d="M18 32c3 1.5 8 1.5 11 0" stroke="'+SGD+'" stroke-width="1.6" fill="none"/>',

    langostinos: plate()+
      '<path d="M18 20c10 0 20 8 22 20-6 3-12 3-16-2-5-6-8-12-6-18Z" fill="'+C+'"/>'+
      '<path d="M22 24c2 2 4 6 5 11M27 22c2 3 4 7 5 12M32 21c2 3 4 8 5 13" stroke="'+CR+'" stroke-width="1.4" fill="none" opacity=".55"/>'+
      '<circle cx="19" cy="21" r="1.6" fill="#1E1712"/>',

    /* ---------- Papas y Guarniciones ---------- */
    'papas-fritas': plate()+
      '<rect x="18" y="18" width="5" height="24" rx="2" fill="'+G+'"/>'+
      '<rect x="25" y="14" width="5" height="28" rx="2" fill="'+GD+'"/>'+
      '<rect x="32" y="19" width="5" height="23" rx="2" fill="'+G+'"/>'+
      '<rect x="39" y="15" width="5" height="27" rx="2" fill="'+GD+'"/>'+
      '<path d="M14 42c0-3 3-5 18-5s18 2 18 5-8 4-18 4-18-1-18-4Z" fill="'+C+'"/>',

    'papa-rellena': plate()+steam()+
      '<path d="M17 30c-1-8 6-14 15-14s16 6 15 14c-1 9-8 13-15 13s-14-4-15-13Z" fill="'+BR+'"/>'+
      '<ellipse cx="32" cy="27" rx="11" ry="5" fill="'+G+'"/>'+
      '<circle cx="27" cy="27" r="1.4" fill="#fff" opacity=".6"/><circle cx="36" cy="26" r="1.4" fill="#fff" opacity=".6"/>',

    /* ---------- Verduras y Vegetarianas ---------- */
    ensalada: plate('rgba(0,0,0,0.15)')+
      '<path d="M13 32a19 19 0 0 1 38 0Z" fill="'+CR+'" opacity=".9"/>'+
      '<circle cx="24" cy="27" r="3.4" fill="'+SG+'"/><circle cx="34" cy="24" r="3" fill="'+SGD+'"/>'+
      '<circle cx="41" cy="29" r="2.6" fill="'+C+'"/><circle cx="28" cy="31" r="2.4" fill="'+G+'"/>',

    'verduras-asadas': plate()+
      '<path d="M18 34c-2-7 3-13 8-13s6 4 4 8c3-2 8-2 9 3 3-1 7 1 6 6-2 4-9 4-13 3-6-1-12-2-14-7Z" fill="'+SG+'"/>'+
      '<path d="M26 22c0-3 2-5 4-5" stroke="'+SGD+'" stroke-width="2" stroke-linecap="round"/>',

    zapallo: plate()+
      '<path d="M32 20c8 0 13 6 13 13s-5 12-13 12-13-5-13-12 5-13 13-13Z" fill="'+G+'"/>'+
      '<path d="M32 20v-5M32 15c-2-2-2-4 0-5" stroke="'+SGD+'" stroke-width="2" fill="none" stroke-linecap="round"/>'+
      '<path d="M26 24v18M32 22v20M38 24v18" stroke="'+GD+'" stroke-width="1.6" opacity=".7"/>',

    falafel: plate()+steam()+
      '<circle cx="22" cy="34" r="7.5" fill="'+SG+'"/><circle cx="35" cy="30" r="7" fill="'+SGD+'"/><circle cx="30" cy="41" r="6.5" fill="'+SG+'"/>'+
      '<circle cx="20" cy="32" r=".8" fill="#3d4a34"/><circle cx="24" cy="36" r=".8" fill="#3d4a34"/>',

    /* ---------- Snacks y Picadas ---------- */
    croquetas: plate()+steam()+
      '<rect x="16" y="26" width="12" height="18" rx="5" fill="'+G+'"/>'+
      '<rect x="30" y="24" width="12" height="20" rx="5" fill="'+GD+'"/>'+
      '<rect x="44" y="27" width="6" height="16" rx="3" fill="'+G+'"/>',

    empanada: plate()+steam()+
      '<path d="M14 30a18 13 0 0 1 36 0c0 7-8 12-18 12S14 37 14 30Z" fill="'+BR+'"/>'+
      '<path d="M20 30c3 4 21 4 24 0" stroke="'+BRD+'" stroke-width="2" fill="none" stroke-linecap="round"/>'+
      '<path d="M23 25l2 2M29 23l2 3M35 23l2 3M41 26l2 2" stroke="'+BRD+'" stroke-width="1.6" stroke-linecap="round"/>',

    nachos: plate()+
      '<path d="M18 42 26 20l7 22Z" fill="'+G+'" transform="rotate(-8 26 31)"/>'+
      '<path d="M28 42 37 18l6 24Z" fill="'+GD+'"/>'+
      '<path d="M40 42 46 24l4 18Z" fill="'+G+'" transform="rotate(8 46 33)"/>'+
      '<circle cx="30" cy="34" r="2" fill="'+C+'"/><circle cx="38" cy="30" r="1.6" fill="'+SG+'"/>',

    'picada-queso': plate()+
      '<path d="M16 36 26 18l18 4-6 18Z" fill="'+G+'"/>'+
      '<circle cx="26" cy="28" r="1.4" fill="'+CR+'"/><circle cx="32" cy="34" r="1.6" fill="'+CR+'"/><circle cx="22" cy="33" r="1.2" fill="'+CR+'"/>',

    /* ---------- Panes y Masas ---------- */
    pan: plate()+steam()+
      '<path d="M14 34c0-9 8-16 18-16s18 7 18 16-8 10-18 10-18-1-18-10Z" fill="'+BR+'"/>'+
      '<path d="M22 24c3-2 6-2 9 0M33 23c3-2 6-2 9 1" stroke="'+BRD+'" stroke-width="2" fill="none" stroke-linecap="round"/>',

    pizza: plate()+
      '<path d="M32 14 52 42a24 24 0 0 1-40 0Z" fill="'+G+'"/>'+
      '<path d="M32 14 52 42H12Z" fill="'+C+'" opacity=".25"/>'+
      '<circle cx="29" cy="27" r="2" fill="'+C+'"/><circle cx="37" cy="31" r="1.8" fill="'+SG+'"/><circle cx="32" cy="35" r="1.6" fill="'+C+'"/>',

    tarta: plate()+
      '<path d="M14 38a18 10 0 0 0 36 0Z" fill="'+BR+'"/>'+
      '<path d="M16 36c4-8 12-13 16-13s12 5 16 13" fill="none" stroke="'+BRD+'" stroke-width="2"/>'+
      '<circle cx="24" cy="30" r="2" fill="'+C+'"/><circle cx="32" cy="27" r="2" fill="'+SG+'"/><circle cx="40" cy="30" r="2" fill="'+C+'"/>',

    /* ---------- Postres y Dulces ---------- */
    torta: plate()+
      '<path d="M16 44V30l16-10 16 10v14Z" fill="'+BR+'"/>'+
      '<path d="M16 30 32 20l16 10-16 9Z" fill="'+G+'"/>'+
      '<circle cx="32" cy="16" r="2.6" fill="'+C+'"/>',

    cookie: plate()+
      '<circle cx="32" cy="30" r="15" fill="'+G+'"/>'+
      '<circle cx="26" cy="25" r="1.8" fill="'+BRD+'"/><circle cx="36" cy="24" r="1.6" fill="'+BRD+'"/>'+
      '<circle cx="39" cy="33" r="1.8" fill="'+BRD+'"/><circle cx="28" cy="35" r="1.6" fill="'+BRD+'"/><circle cx="33" cy="30" r="1.4" fill="'+BRD+'"/>',

    donut: plate()+
      '<circle cx="32" cy="30" r="15" fill="'+C+'"/><circle cx="32" cy="30" r="5.5" fill="#1E1712" opacity=".18"/>'+
      '<circle cx="24" cy="24" r="1.4" fill="'+CR+'"/><circle cx="34" cy="20" r="1.4" fill="'+SG+'"/><circle cx="41" cy="27" r="1.4" fill="'+G+'"/><circle cx="38" cy="37" r="1.4" fill="'+CR+'"/><circle cx="26" cy="38" r="1.4" fill="'+G+'"/>',

    'fruta-asada': plate()+steam()+
      '<circle cx="27" cy="30" r="11" fill="'+C+'"/><circle cx="40" cy="33" r="8" fill="'+G+'"/>'+
      '<path d="M27 19c0-2 2-3 3-2" stroke="'+SGD+'" stroke-width="2" fill="none" stroke-linecap="round"/>',

  };

  function svgOf(id){
    var body = ICONS[id] || ICONS.granola;
    return '<svg viewBox="0 0 64 64" fill="none">'+body+'</svg>';
  }

  /* ---------------- Fotos de banco libre (Unsplash License) ----------------
     Representan el TIPO de plato, no la foto exacta de cada receta.
     Todas verificadas como "Free to use under the Unsplash License"
     (uso comercial y no comercial permitido, sin atribución obligatoria).
     Créditos completos en README.md / pantalla "Más". */
  var PHOTOS = {
    huevo:              'photo-1642451378137-7bf98fb6a65a',
    tostada:             'photo-1761027101409-fa96d88349c7',
    muffin:              'photo-1557925923-6982bd9650ff',
    granola:             'photo-1725883691833-97103ecd582a',
    alitas:              'photo-1736952332338-44dc07283462',
    'pollo-entero':      'photo-1672787380741-6fe6c7450668',
    albondiga:           'photo-1642354609876-5386fea5e7fc',
    bife:                'photo-1600891964092-4316c288032e',
    langostinos:         'photo-1631233208988-edcbb30e8bd8',
    'pescado-entero':    'photo-1572862905000-c5b6244027a5',
    'papa-rellena':      'photo-1642522685167-cf414ea225be',
    'papas-fritas':      'photo-1686908536759-4702520184b9',
    zapallo:             'photo-1570639831023-bb6815023c5c',
    'verduras-asadas':   'photo-1606791422814-b32c705e3e2f',
    falafel:             'photo-1718801594202-87766a1d5ce5',
    nachos:              'photo-1564758565388-0d5da0cbb08c',
    'picada-queso':      'photo-1558221693-89a565d7ecd8',
    pan:                 'photo-1719161148345-c88b05af8186',
    pizza:               'photo-1591985666643-1ecc67616216',
    tarta:               'photo-1608855725042-e95ffd4ca487',
    cookie:              'photo-1568051243858-533a607809a5',
    torta:               'photo-1564844536308-75c540dbf14e',
    'fruta-asada':       'photo-1744028982703-b143467bdaa3',
  };

  function stockPhotoUrl(iconId, width){
    var base = PHOTOS[iconId];
    if(!base) return null;
    return 'https://images.unsplash.com/'+base+'?q=75&w='+(width||600)+'&auto=format&fit=crop';
  }

  /* ---------------- Asignación receta -> ícono ---------------- */
  var RULES_BY_CAT = {
    'Desayunos y Meriendas': [
      ['huevo', /\bhuevo|omelet|frittata\b/i],
      ['waffle', /\bwaffle|panqueque|pancake\b/i],
      ['muffin', /\bmuffin|bollo|scone|magdalena\b/i],
      ['tostada', /\btosta|tostada\b/i],
      ['granola', /\bgranola|avena|yogur\b/i],
    ],
    'Pollo': [
      ['alitas', /\balitas?\b/i],
      ['nuggets-pollo', /\bnugget|milanesa|croqueta\b/i],
      ['pollo-entero', /\bpollo|pechuga|muslo|pavo\b/i],
    ],
    'Carnes': [
      ['hamburguesa', /\bhamburguesa\b/i],
      ['albondiga', /\balb[oó]ndiga|kefta\b/i],
      ['brocheta', /\bbrocheta|pincho|espeto\b/i],
      ['bife', /\bbife|chuleta|costilla|lomo|filete|cuadril|carne|ternera|cerdo|cordero|buey|chorizo|salchicha|asado\b/i],
    ],
    'Pescados y Mariscos': [
      ['langostinos', /\blangostino|gamba|camar[oó]n|mejill[oó]n|calamar\b/i],
      ['pescado-entero', /\bpescado|salm[oó]n|merluza|at[uú]n|trucha|tilapia|fish|bacalao|rape\b/i],
    ],
    'Papas y Guarniciones': [
      ['papa-rellena', /\brellena|rellenas\b/i],
      ['papas-fritas', /./], // default for anything else in this category
    ],
    'Verduras y Vegetarianas': [
      ['ensalada', /\bensalada\b/i],
      ['falafel', /\bfalafel|garbanzo|lenteja|quinoa\b/i],
      ['zapallo', /\bzapallo|calabaza\b/i],
      ['verduras-asadas', /./], // default para el resto de la categoría
    ],
    'Snacks y Picadas': [
      ['empanada', /\bempanada|rollito|nem\b/i],
      ['nachos', /\bnachos|quesadilla|tortilla\b/i],
      ['croquetas', /\bcroqueta\b/i],
      ['tostada', /\btosta|bruschetta\b/i],
      ['picada-queso', /./],
    ],
    'Panes y Masas': [
      ['pizza', /\bpizza|piadina\b/i],
      ['tarta', /\btarta|hojaldre\b/i],
      ['pan', /./],
    ],
    'Postres y Dulces': [
      ['donut', /\bdonut|dona\b/i],
      ['cookie', /\bgalleta|cookie|brownie\b/i],
      ['fruta-asada', /\bmanzana|pera|banana|pl[aá]tano|ciruela|durazno\b/i],
      ['muffin', /\bmuffin\b/i],
      ['torta', /./],
    ],
  };

  var CATEGORY_FALLBACK = {
    'Desayunos y Meriendas':'granola','Pollo':'pollo-entero','Carnes':'bife',
    'Pescados y Mariscos':'pescado-entero','Papas y Guarniciones':'papas-fritas',
    'Verduras y Vegetarianas':'verduras-asadas','Snacks y Picadas':'picada-queso',
    'Panes y Masas':'pan','Postres y Dulces':'torta'
  };

  function pickIcon(recipe){
    var rules = RULES_BY_CAT[recipe.category] || [];
    for(var i=0;i<rules.length;i++){
      if(rules[i][1].test(recipe.title)) return rules[i][0];
    }
    return CATEGORY_FALLBACK[recipe.category] || 'granola';
  }

  function photoFor(recipe, width){
    return stockPhotoUrl(pickIcon(recipe), width);
  }

  global.DishIcons = { svgOf: svgOf, pickIcon: pickIcon, photoFor: photoFor };

})(window);
