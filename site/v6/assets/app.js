/* GeoQuantix — site public. Le contenu vient des fichiers /content/*.json,
   modifiables par l'équipe depuis /admin. */
(function () {
  'use strict';
  var D = {};
  var state = { filter: 'tous', news: 'tous', menu: false, dd: false, lb: null, contact: { besoin: '', message: '' } };
  var cart = loadCart();
  var app = document.getElementById('app');

  var NAV = [
    ['expertises', 'Expertises', [['services', 'Tous nos services', 'Nos 7 domaines de compétences'], ['services/topo', 'Topographie & géomatique', 'Levés, bornage, implantation, SIG'], ['services/stat', 'Statistique appliquée', 'Enquêtes, données, cartographie'], ['services/agro', 'Agronomie intelligente', 'Sols, diagnostic, EIE'], ['formation', 'Formation professionnelle', 'AutoCAD, Covadis, QGIS, terrain']], 'leve-gnss-carnet'],
    ['boutique', 'Boutique', [['boutique', 'Toute la boutique', 'Appareils et terrains'], ['boutique/appareils', 'Appareils topographiques', 'GNSS, stations totales, drones'], ['terrains', 'Terrains sécurisés', 'Parcelles bornées, ACD ou TF'], ['services/equip', 'Location de matériel', 'Avec ou sans opérateur'], ['panier', 'Mon panier', 'Finaliser ma commande']], 'gnss-base'],
    ['logiciels', 'Logiciels', [['logiciels', 'Quantix Land', 'Gestion foncière et lotissements'], ['/telechargement', 'Télécharger Quantix Land', 'Windows et Mac · version 2027'], ['test-quantix-land', 'Présentation · janvier 2027', 'Inscription en ligne, à Abidjan'], ['quantix-ia', 'Quantix IA · bientôt', 'L’intelligence artificielle du foncier ivoirien'], ['contact', 'Logiciel sur mesure', 'Applications web et mobiles']], 'drone-lotissement'],
    ['entreprise', 'L’entreprise', [['a-propos', 'À propos', 'Notre histoire et nos valeurs'], ['equipe', 'Notre équipe', 'Les femmes et les hommes de GeoQuantix'], ['actualites', 'Actualités', 'Nouveautés et minute du géomètre'], ['references', 'Références', 'Ils nous ont fait confiance'], ['galerie', 'Galerie', 'Nos chantiers en images'], ['candidature', 'Candidature spontanée', 'Rejoignez-nous']], 'equipe-plage'],
    ['contact', 'Contact']];
  var PARENT = { services: 'expertises', formation: 'expertises', produit: 'boutique', panier: 'boutique', terrains: 'boutique', 'test-quantix-land': 'logiciels', 'quantix-ia': 'logiciels', actualites: 'entreprise', 'a-propos': 'entreprise', equipe: 'entreprise', references: 'entreprise', galerie: 'entreprise', candidature: 'entreprise' };
  var NCAT = { entreprise: 'Entreprise', produits: 'Produits', minute: 'La minute du géomètre' };
  var CATL = { appareils: 'Appareil topographique', terrains: 'Terrain' };
  var POINTS = { appareils: ["Neuf ou d'occasion garanti", 'Mise en main incluse', 'Service après-vente et suivi par numéro de série', 'Location possible sur demande'],
    terrains: ['Parcelle levée et bornée par nos géomètres', 'ACD ou TF', 'Paiement comptant ou échelonné', 'Conseil juridique et technique avant achat'] };

  // ---------- utilitaires
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fcfa(n) { return Number(n).toLocaleString('fr-FR') + ' FCFA'; }
  function price(p) { return p.prix > 0 ? fcfa(p.prix) : 'Prix sur demande'; }
  function wa(text) { return 'https://wa.me/' + String(D.site.whatsapp || '').replace(/[^0-9]/g, '') + '?text=' + encodeURIComponent(text); }
  function tel(t) { return 'tel:+225' + t.replace(/[^0-9]/g, ''); }
  function loadCart() { try { return JSON.parse(localStorage.getItem('gq-cart') || '{}'); } catch (e) { return {}; } }
  function saveCart() { try { localStorage.setItem('gq-cart', JSON.stringify(cart)); } catch (e) {} }
  function cartCount() { return Object.keys(cart).reduce(function (a, k) { return a + cart[k]; }, 0); }
  function prodById(id) { return (D.produits.items || []).filter(function (p) { return p.id === id; })[0]; }
  var ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function btn(label, href, cls) { return '<a class="btn ' + (cls || '') + '" href="' + href + '">' + esc(label) + ARROW + '</a>'; }
  function eyebrow(n, l) { return '<p class="eyebrow">' + esc(l) + '</p>'; }
  function h2(t) { return '<h2 class="h2 reveal">' + esc(t) + '</h2>'; }
  function headrow(left, right) { return '<div class="headrow"><div>' + left + '</div>' + (right || '') + '</div>'; }
  function section(inner, alt) { return '<section class="section' + (alt ? ' alt' : '') + '"><div class="container stack">' + inner + '</div></section>'; }
  function checklist(items, cols) { return '<ul class="checklist' + (cols ? ' cols' : '') + '">' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function contours(small) {
    return '<svg class="contours' + (small ? ' small' : '') + '" viewBox="0 0 760 560" aria-hidden="true"><g fill="none" stroke="#CFCCC6" stroke-width="1.4">' +
      '<path d="M380 40 C540 20 700 140 670 290 C640 440 480 530 330 495 C180 460 110 330 155 205 C190 105 270 55 380 40 Z"/><path d="M383 95 C505 80 625 170 605 285 C585 400 465 460 345 438 C225 416 175 318 210 228 C238 152 295 108 383 95 Z"/>' +
      '<path d="M388 150 C470 140 555 200 543 283 C531 366 450 403 365 390 C280 377 248 307 270 245 C290 190 330 158 388 150 Z"/><path d="M393 205 C442 200 495 235 488 284 C481 333 433 353 383 345 C335 337 315 298 330 262 C344 230 362 210 393 205 Z"/>' +
      '<path d="M397 250 C420 248 442 264 439 287 C436 309 414 317 393 313 C373 309 365 293 371 278 C377 263 384 252 397 250 Z"/></g>' +
      '<circle class="pulse" cx="405" cy="283" r="10" fill="none" stroke="#fff" stroke-width="2"/><circle class="pulse p2" cx="405" cy="283" r="10" fill="none" stroke="#fff" stroke-width="2"/><circle cx="405" cy="283" r="5" fill="#fff"/></svg>';
  }
  function banner(crumb, title, text, img) {
    return '<section class="banner">' + (img ? '<div class="bg-wrap" data-speed="0.3"><img class="bg ken" src="' + esc(img) + '" alt=""></div><div class="veil"></div>' : '') + contours(true) +
      '<div class="container inner"><p class="crumb kick"><a href="#/">Accueil</a> / ' + esc(crumb) + '</p><h1 class="split-h">' + splitWords(title) + '</h1><p class="sub kick k2">' + esc(text) + '</p></div></section>';
  }
  function cta() {
    var t = D.site.telephones[1] || D.site.telephones[0];
    return '<section class="cta"><img class="ken" src="/images/uploads/ferroviaire-station.jpg" alt=""><div class="veil"></div><div class="container"><div style="flex:1 1 520px"><h2 class="reveal">Un projet ? Parlons-en dès aujourd\'hui.</h2><p class="reveal">Devis gratuit, réponse rapide, intervention partout en Côte d\'Ivoire.</p></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px">' + btn('Demander un devis', '#/contact', 'light') + '<a class="btn ghostlight" href="' + tel(t) + '">' + esc(t) + ARROW + '</a></div></div></section>';
  }

  // ---------- cartes
  function domCard(d, tall) {
    var href = d.page ? '#/' + d.page : '#/services/' + d.id;
    return '<a class="xcard xsvc" href="' + href + '"><span class="ximg"><img src="' + esc(d.image) + '" alt="" loading="lazy"></span><span class="xbody"><strong>' + esc(d.titre) + '</strong><small>' + esc(d.resume) + '</small><i>Découvrir</i></span></a>';
  }
  function prodCard(p) {
    return '<article class="card"><a class="media" href="#/produit/' + esc(p.id) + '"><img src="' + esc(p.image) + '" alt="' + esc(p.nom) + '" loading="lazy"></a><div class="body">' +
      '<p class="cat">' + CATL[p.categorie] + '</p><h3><a href="#/produit/' + esc(p.id) + '">' + esc(p.nom) + '</a></h3><p class="desc">' + esc(p.description) + '</p><p class="price">' + price(p) + '</p>' +
      '<div class="row"><button class="btn" data-add="' + esc(p.id) + '">Ajouter au panier</button><a class="info" href="#/produit/' + esc(p.id) + '" aria-label="Détails : ' + esc(p.nom) + '">i</a></div></div></article>';
  }
  function newsCard(a) {
    var meta = NCAT[a.categorie] + (a.date ? ' · ' + a.date : '');
    return '<article class="card"><a class="media" style="aspect-ratio:16/10" href="#/actualites/' + esc(a.id) + '"><img src="' + esc(a.image) + '" alt="" loading="lazy"></a><div class="body" style="padding:22px;gap:8px">' +
      '<p class="cat">' + esc(meta) + '</p><h3 style="font-size:20px"><a href="#/actualites/' + esc(a.id) + '">' + esc(a.titre) + '</a></h3><p class="desc" style="font-size:15px">' + esc(a.resume) + '</p><a class="linkbtn" style="text-decoration:none" href="#/actualites/' + esc(a.id) + '">Lire l\'article →</a></div></article>';
  }
  function gallery(items) {
    return '<div class="grid" style="--min:230px;gap:16px">' + items.map(function (g, i) {
      return '<button class="tile" data-lb="' + i + '" aria-label="Agrandir : ' + esc(g.legende) + '"><img src="' + esc(g.image) + '" alt="' + esc(g.legende) + '" loading="lazy"><span>' + esc(g.legende) + '</span></button>';
    }).join('') + '</div>';
  }
  function logos() {
    return '<div class="grid" style="--min:200px;gap:16px">' + (D.references.logos || []).map(function (l) {
      return l.logo ? '<div class="logo-tile img"><div class="lt-img"><img src="' + esc(l.logo) + '" alt="' + esc(l.nom) + '" loading="lazy"></div><span class="lt-cap">' + esc(l.nom) + (l.detail ? ' · ' + esc(l.detail) : '') + '</span></div>'
        : '<div class="logo-tile name"><strong>' + esc(l.nom) + '</strong>' + (l.detail ? '<small>' + esc(l.detail) + '</small>' : '') + '</div>';
    }).join('') + '</div>';
  }
  var IA_SVG = '<svg class="float ia-art" width="100%" viewBox="0 0 360 300" style="max-width:420px" role="img" aria-label="Quantix IA, réseau neuronal sur une parcelle">' +
    '<defs><linearGradient id="iag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6F67D6"/><stop offset="1" stop-color="#C3BDF0"/></linearGradient>' +
    '<radialGradient id="iah" cx="50%" cy="42%" r="54%"><stop offset="0" stop-color="#6F67D6" stop-opacity=".55"/><stop offset="1" stop-color="#6F67D6" stop-opacity="0"/></radialGradient></defs>' +
    '<circle cx="180" cy="132" r="128" fill="url(#iah)"/>' +
    '<g fill="none" stroke="#CFCCC6" stroke-opacity=".30" stroke-width="1.4"><path d="M64 236l76-44 72 26 84-48"/><path d="M64 236V150l76-44 72 26 84-48v86"/><path d="M140 192v-86M212 218v-86"/></g>' +
    '<g stroke="url(#iag)" stroke-width="1.6" fill="none" opacity=".85">' +
    '<path d="M110 96l70-36 70 36M110 96v72l70 36 70-36V96M110 168l70-36 70 36M180 60v72M180 132v72"/></g>' +
    '<g fill="#fff"><circle cx="110" cy="96" r="5.5"/><circle cx="250" cy="96" r="5.5"/><circle cx="110" cy="168" r="5.5"/><circle cx="250" cy="168" r="5.5"/><circle cx="180" cy="204" r="5.5"/></g>' +
    '<circle class="pulse" cx="180" cy="60" r="9" fill="url(#iag)"/><circle class="pulse p2" cx="180" cy="132" r="13" fill="url(#iag)"/>' +
    '<g font-family="ui-monospace,Menlo,monospace" font-size="11" fill="#B9B6B0" letter-spacing="2">' +
    '<text x="30" y="276">ACD</text><text x="104" y="276">TF</text><text x="166" y="276">BORNAGE</text><text x="272" y="276">LEVÉ</text></g>' +
    '<g stroke="#6F67D6" stroke-width="1.2" opacity=".55"><path d="M24 264h312"/></g></svg>';
  var QL_SVG = '<svg class="float" width="100%" viewBox="0 0 360 240" style="max-width:460px" role="img" aria-label="Plan de lotissement dans Quantix Land"><rect x="4" y="4" width="352" height="232" rx="16" fill="#1E4777"/><rect x="4" y="4" width="352" height="32" rx="16" fill="#3B32A8"/>' +
    '<g fill="none" stroke="#CFCCC6" stroke-width="2"><path d="M30 60h90v60H30zM120 60h90v60h-90zM210 60h90v60h-90zM30 140h90v70H30zM120 140h90v70h-90zM210 140h90v70h-90z"/></g><path class="lot" d="M120 140h90v70h-90z" fill="#fff" opacity=".9"/><path d="M30 130h300" stroke="#fff" stroke-width="6" opacity=".3"/></svg>';

  // ---------- pages
  var P = {};
  function splitWords(t, cls) {
    return String(t).split(' ').map(function (w, i) { return '<span class="sw"><span class="swi" style="--i:' + i + '">' + esc(w) + '</span></span>'; }).join(' ');
  }
  P[''] = function () {
    var s = D.site, items = D.produits.items, svc = D.services.items;
    var hero = '<section class="hero hero-v" data-hero>' +
      '<div class="hero-media" data-speed="0.35"><video class="hero-video" src="' + esc(s.hero_video) + '" poster="' + esc(s.hero_poster) + '" autoplay muted loop playsinline preload="auto"></video></div>' +
      '<div class="veil grad"></div>' + contours() + '<div class="grain" aria-hidden="true"></div>' +
      '<div class="container inner"><p class="eyebrow kick" style="color:#C3CBFF">' + esc(s.slogan) + '</p>' +
      '<h1 class="mega"><span class="line">' + splitWords(s.hero_titre) + '</span><span class="line accent">' + splitWords(s.hero_titre_accent) + '</span></h1>' +
      '<p class="sub kick k2">' + esc(s.hero_texte) + '</p><div class="kick k3" style="display:flex;flex-wrap:wrap;gap:12px;margin-top:8px">' + btn('Demander un devis gratuit', '#/contact', 'light magnet') + btn('Découvrir nos services', '#/services', 'ghostlight magnet') + '</div></div>' +
      '<canvas class="constel" data-constel aria-hidden="true"></canvas><div class="scanline" aria-hidden="true"></div>' +'<div class="hud" aria-hidden="true"><i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>' +'<div class="hud-tick"><span class="dot"></span><span data-ticker>RTK FIX · 34 SAT · PDOP 0.8</span></div></div>' +'<div class="hero-coords" aria-hidden="true"><span>N 6°49′ · W 5°16′</span><span data-clock></span></div>' +
      '<div class="scrollhint" aria-hidden="true"></div></section>';
    var about = '<section class="section"><div class="container split">' +
      '<div class="duo"><figure class="mask" data-speed="-0.06"><img src="' + esc(s.apropos_images[0]) + '" alt="Équipe GeoQuantix en mission"></figure><figure class="mask m2" data-speed="0.08"><img src="' + esc(s.apropos_images[1]) + '" alt="Levé GNSS et prise de notes"></figure></div>' +
      '<div class="stack" style="gap:22px">' + eyebrow('01', 'Qui sommes-nous') + h2(s.apropos_titre) + '<p class="lead reveal">' + esc(s.apropos_texte) + '</p>' + checklist(s.atouts.slice(0, 4)) + '<div>' + btn('En savoir plus', '#/a-propos', 'magnet') + '</div></div></div></section>';
    var words = ['Topographie', 'Géomatique', 'Bornage', 'Lotissement', 'Implantation', 'GNSS RTK', 'Stations totales', 'Drones', 'Terrains sécurisés', 'Quantix Land', 'SIG', 'Formation', 'Statistique', 'Agronomie'];
    var w = words.map(function (x) { return '<span>' + x + '</span>'; }).join('');
    var marquee = '<div class="marquee" aria-hidden="true" data-velo><div class="track">' + w + w + '</div></div>';
    var aerial = ['drone-plage', 'drone-lotissement', 'drone-littoral-chantier', 'drone-parcelles', 'drone-lagune', 'drone-ville'];
    var caps = ['Littoral', 'Lotissement en viabilisation', 'Chantier côtier', 'Parcelles et voirie', 'Lagune', 'Ville de l’intérieur'];
    var hscroll = '<section class="hs" data-hs><div class="hs-sticky"><div class="hs-head container"><div>' + eyebrow('02', 'Vue du ciel') + '<h2 class="h2" style="color:#fff">Nos drones voient<br>ce que la carte ignore.</h2></div><p class="hs-count"><b data-hs-n>01</b> / 0' + aerial.length + '</p></div>' +
      '<div class="hs-track" data-hs-track>' + aerial.map(function (k, i) { return '<figure class="hs-card"><img src="/images/uploads/' + k + '.jpg" alt="' + esc(caps[i]) + '" loading="lazy"><figcaption><b>0' + (i + 1) + '</b> ' + esc(caps[i]) + '</figcaption></figure>'; }).join('') +
      '<div class="hs-end"><p>Levés aériens, orthophotos et suivi de chantier par drone.</p>' + btn('Demander un levé drone', '#/contact', 'light magnet') + '</div></div>' +
      '<div class="hs-bar"><i data-hs-bar></i></div></div></section>';
    var doms = section(headrow(eyebrow('03', 'Nos expertises') + h2('Sept domaines, un seul partenaire'), btn('Tous nos services', '#/services', 'ghost magnet')) +
      '<div class="grid" style="--min:260px;gap:18px">' + svc.map(function (d) { return domCard(d); }).join('') + '</div>', true);
    var vid = '<section class="section dark vidsec">' + contours() + '<div class="container split" style="position:relative">' +
      '<div class="phone reveal" data-speed="-0.05"><video src="' + esc(s.video_terrain) + '" poster="' + esc(s.video_terrain_poster) + '" autoplay muted loop playsinline preload="metadata"></video><span class="rec">● REC</span></div>' +
      '<div class="stack" style="gap:22px">' + eyebrow('04', 'En direct du terrain') + '<h2 class="h2 reveal">Chaque point implanté<br><span style="color:#C3CBFF">est un point vérifié.</span></h2>' +
      '<p class="lead reveal">Station totale, GNSS RTK, contrôles systématiques : nos techniciens implantent vos ouvrages au centimètre, puis vérifient avant de partir.</p>' +
      '<ol class="steps mini">' + s.processus.map(function (p, i) { return '<li class="reveal"><b>0' + (i + 1) + '</b><strong>' + esc(p.titre) + '</strong></li>'; }).join('') + '</ol></div></div></section>';
    var shop = section(headrow(eyebrow('05', 'Boutique en ligne') + h2('Matériel et terrains, en quelques clics'), btn('Voir toute la boutique', '#/boutique', 'magnet')) +
      '<div class="grid" style="--min:250px">' + items.filter(function (p) { return (p.a_la_une === true || p.a_la_une === 'True' || p.a_la_une === 'true') && p.disponible !== false && p.disponible !== 'False'; }).map(prodCard).join('') + '</div>');
    var team = '<section class="teamband"><div class="tb-media" data-speed="0.25"><img src="' + esc(s.equipe_photo) + '" alt="L’équipe GeoQuantix sur le littoral"></div><div class="veil grad2"></div>' +
      '<div class="container tb-inner">' + eyebrow('06', 'Notre équipe') + '<h2 class="mega2 reveal">Des femmes et des hommes<br>de terrain.</h2><p class="lead reveal" style="color:#DCE2F0">Bottes aux pieds, GNSS en main : une équipe jeune et exigeante qui va là où vos projets commencent.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px">' + btn('Rencontrer l’équipe', '#/equipe', 'light magnet') + btn('Nous rejoindre', '#/candidature', 'ghostlight magnet') + '</div></div></section>';
    var ql = '<section class="section"><div class="container"><div class="ql">' + contours(true) + '<div class="stack" style="flex:1 1 420px;gap:18px;position:relative">' + eyebrow('07', 'Logiciel') +
      '<p class="qlword"><span>Quantix</span><span>&nbsp;Land</span></p><p style="margin:0;font-size:18px;color:#DCE2F0">' + esc(s.quantix_land_texte) + '</p><div style="display:flex;flex-wrap:wrap;gap:12px">' +
      btn('Découvrir Quantix Land', '#/logiciels', 'light magnet') + '<a class="btn ghostlight magnet" href="#/contact" data-need="Démonstration Quantix Land">Demander une démo' + ARROW + '</a></div></div><div class="tilt" style="flex:1 1 360px;display:flex;justify-content:center;position:relative">' + QL_SVG + '</div></div></div></section>';
    var gal = section(headrow(eyebrow('08', 'Sur le terrain') + h2('Nos chantiers en images'), btn('Toute la galerie', '#/galerie', 'ghost magnet')) + gallery(D.galerie.items.slice(0, 8)), true);
    var news = section(headrow(eyebrow('09', 'Actualités') + h2('Les dernières nouvelles'), btn('Toutes les actualités', '#/actualites', 'ghost magnet')) + '<div class="grid" style="--min:300px">' + D.actualites.items.slice(0, 3).map(newsCard).join('') + '</div>');
    var refs = section(headrow(eyebrow('10', 'Références') + h2('Ils nous ont fait confiance'), btn('Voir nos références', '#/references', 'ghost magnet')) + logos(), true);
    state.lbItems = D.galerie.items.slice(0, 8);
    var W1 = [['ferroviaire-station', 'Levé ferroviaire'], ['technicien-station', 'Station totale'], ['niveau-urbain', 'Nivellement urbain'], ['poste-electrique', 'Poste électrique'], ['leve-prisme', 'Levé au prisme'], ['ferroviaire-mire', 'Contrôle de voie'], ['equipe-technicien', 'Nos techniciens']];
    var W2 = [['niveau-chantier', 'Nivellement de fouilles'], ['station-ecran', 'Acquisition'], ['gnss-base', 'Base GNSS'], ['implantation-gnss', 'Implantation'], ['jalon', 'Piquetage'], ['borne', 'Bornage'], ['recepteur', 'Récepteur GNSS'], ['aerien', 'Vue aérienne']];
    var wrow = function (L, dir) { var h = L.map(function (x, i) { return '<figure class="wall-it"><img src="/images/uploads/' + x[0] + '.jpg" alt="' + x[1] + '" loading="lazy"><figcaption><b>GQ-' + String(i + 1 + (dir ? 20 : 0)).padStart(3, '0') + '</b>' + x[1] + '</figcaption></figure>'; }).join(''); return '<div class="wall-row' + (dir ? ' rev' : '') + '"><div class="wall-track">' + h + h + '</div></div>'; };
    var wall = '<section class="section dark wall"><div class="container">' + headrow(eyebrow('05', 'Sur le terrain, partout') + h2('Nos équipes en mission'), btn('Voir nos chantiers', '#/galerie', 'light magnet')) + '</div>' + wrow(W1, 0) + wrow(W2, 1) + '</section>';
    var iaTeaser = '<section class="section" style="padding-top:0"><div class="container"><div class="ia-teaser reveal">' +
      '<div><p class="ia-tag">Nouveau · en conception</p>' +
      '<h3 style="margin-top:14px">Quantix IA</h3>' +
      '<p>L\u2019intelligence artificielle sp\u00e9cialis\u00e9e dans le foncier ivoirien et la topographie. Disponible mi-2027.</p></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px">' + btn('D\u00e9couvrir Quantix IA', '#/quantix-ia', 'light magnet') +
      '<a class="btn ghostlight magnet" href="#/quantix-ia#ia-liste">\u00catre pr\u00e9venu' + ARROW + '</a></div></div></div></section>';
    // ----- Accueil v5 : clair, structuré, peu de blocs
    var xb = function (label, href, cls) { return '<a class="xbtn ' + (cls || '') + '" href="' + href + '">' + esc(label) + ARROW + '</a>'; };
    var xhead = function (kick, title, text, button) { return '<div class="xhead"><div><p class="xkick">' + esc(kick) + '</p><h2>' + esc(title) + '</h2></div><div class="r">' + (text ? '<p>' + esc(text) + '</p>' : '') + (button || '') + '</div></div>'; };
    var chips = [['services', 'Topographie', 'Levés, bornage, implantation'], ['boutique/appareils', 'Matériel', 'Vente et location'], ['terrains', 'Terrains', 'Parcelles avec ACD ou TF'], ['logiciels', 'Quantix Land', 'Logiciel de gestion foncière'], ['formation', 'Formation', 'Topographie, SIG, DAO']];
    var xhero = '<section class="xhero"><video class="xhero-bg" src="' + esc(s.hero_video) + '" poster="' + esc(s.hero_poster) + '" autoplay muted loop playsinline preload="auto"></video><div class="xhero-veil"></div>' +
      '<div class="container xhero-in"><div><h1><span>' + esc(s.hero_titre) + '</span><span class="acc">' + esc(s.hero_titre_accent) + '</span></h1><p>' + esc(s.hero_texte) + '</p>' +
      '<div class="xrow">' + xb('Demander un devis gratuit', '#/contact') + xb('Découvrir nos services', '#/services', 'linew') + '</div></div>' +
      '<nav class="xchips" aria-label="Accès rapide">' + chips.map(function (c) { return '<a href="#/' + c[0] + '"><strong>' + esc(c[1]) + '</strong><small>' + esc(c[2]) + '</small></a>'; }).join('') + '</nav></div></section>';
    var xstats = '<section class="xstats"><div class="container">' + [[svc.length, 'Domaines d’expertise'], [items.length, 'Produits en boutique'], [(D.references.logos || []).length, 'Références'], [(s.villes || []).length, 'Villes de référence']].map(function (x) { return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div></section>';
    var xsvc = '<section class="xsec dark"><div class="container">' + xhead('Nos services', 'L’expertise GeoQuantix au service de vos projets', 'Du levé de terrain au logiciel : un seul partenaire, partout en Côte d’Ivoire.', xb('Tous nos services', '#/services')) +
      '<div class="xgrid c3">' + svc.slice(0, 6).map(function (d) { return '<a class="xcard xsvc" href="' + (d.page ? '#/' + d.page : '#/services/' + d.id) + '"><span class="ximg"><img src="' + esc(d.image) + '" alt="" loading="lazy"></span><span class="xbody"><strong>' + esc(d.titre) + '</strong><small>' + esc(d.resume) + '</small><i>Découvrir</i></span></a>'; }).join('') + '</div></div></section>';
    var une = items.filter(function (p) { return (p.a_la_une === true || p.a_la_une === 'True' || p.a_la_une === 'true') && p.disponible !== false && p.disponible !== 'False'; }).slice(0, 4);
    var xshop = '<section class="xsec soft"><div class="container">' + xhead('Boutique', 'Acheter ou louer du matériel topographique', 'GNSS, stations totales, scanners, niveaux et accessoires.', xb('Voir toute la boutique', '#/boutique')) +
      '<div class="xgrid c4">' + une.map(function (p) { return '<a class="xcard xprod" href="#/produit/' + esc(p.id) + '"><span class="ximg sq"><img src="' + esc(p.image) + '" alt="' + esc(p.nom) + '" loading="lazy"><em>' + CATL[p.categorie] + '</em></span><span class="xbody"><strong>' + esc(p.nom) + '</strong><small>' + esc(p.description) + '</small><b>' + price(p) + '</b><i>Découvrir →</i></span></a>'; }).join('') + '</div></div></section>';
    var xsoft = '<section class="xsec"><div class="container">' + xhead('Logiciels', 'Nos logiciels pour le foncier', '', '') +
      '<div class="xsoft"><div class="xpanel a"><span class="tag">Version 2027 · Windows et Mac</span><h3>Quantix Land</h3><p>' + esc(s.quantix_land_texte) + '</p><div class="xrow">' + xb('Découvrir', '#/logiciels', 'white') + '<a class="xbtn linew" href="/telechargement">Télécharger' + ARROW + '</a></div></div>' +
      '<div class="xpanel b"><span class="tag">En conception · disponible mi-2027</span><h3>Quantix IA</h3><p>L’intelligence artificielle spécialisée dans les questions foncières en Côte d’Ivoire et la topographie.</p><div class="xrow">' + xb('Découvrir', '#/quantix-ia', 'white') + xb('Être prévenu', '#/quantix-ia#ia-liste', 'linew') + '</div></div></div></div></section>';
    state.lbItems = D.galerie.items.slice(0, 4);
    var xgal = '<section class="xsec soft"><div class="container">' + xhead('Réalisations', 'Nos chantiers en images', '', xb('Toute la galerie', '#/galerie', 'line')) + gallery(state.lbItems) + '</div></section>';
    var xnews = '<section class="xsec"><div class="container">' + xhead('Actualités', 'Actualités récentes', '', xb('Toutes les actualités', '#/actualites', 'line')) +
      '<div class="xgrid c3">' + D.actualites.items.slice(0, 3).map(function (a) { return '<a class="xcard xprod" href="#/actualites/' + esc(a.id) + '"><span class="ximg"><img src="' + esc(a.image) + '" alt="" loading="lazy"><em>' + esc(NCAT[a.categorie] || '') + '</em></span><span class="xbody"><strong>' + esc(a.titre) + '</strong><small>' + esc(a.resume) + '</small><i>Lire l’article →</i></span></a>'; }).join('') + '</div></div></section>';
    var xrefs = '<section class="xsec soft"><div class="container">' + xhead('Références', 'Ils nous ont fait confiance', '', xb('Voir nos références', '#/references', 'line')) + logos() + '</div></section>';
    return '<div class="xhome">' + xhero + xstats + xsvc + xshop + xsoft + xgal + xnews + xrefs + '</div>' + cta();
  };
  P.services = function (id) {
    var svc = D.services.items;
    if (id) {
      var d = svc.filter(function (x) { return x.id === id; })[0];
      if (!d) return notFound();
      var others = svc.filter(function (x) { return x.id !== id; }).map(function (o) { return '<a class="tab" style="text-decoration:none" href="' + (o.page ? '#/' + o.page : '#/services/' + o.id) + '">' + esc(o.titre) + '</a>'; }).join('');
      return banner('Services', d.titre, d.intro, d.image) +
        section('<div class="split" style="align-items:flex-start"><div class="stack" style="flex:999 1 520px;gap:24px">' + eyebrow('—', 'Nos prestations') + h2('Ce que nous faisons pour vous') + checklist(d.prestations || [], true) + '</div>' +
          '<aside class="panel" style="flex:1 1 320px"><h2 style="margin:0;font-size:28px">Un projet ?</h2><p>Décrivez votre besoin : nous revenons vers vous avec une proposition adaptée.</p><a class="btn light block" href="#/contact" data-need="' + esc(d.besoin) + '">Demander un devis' + ARROW + '</a><p>Ou appelez le ' + esc(D.site.telephones[1]) + '</p></aside></div>') +
        section(eyebrow('—', 'Nos autres domaines') + '<div class="tabs">' + others + '</div>', true);
    }
    return banner('Services', 'Nos domaines de compétences', "Une équipe multidisciplinaire, équipée de matériel de dernière génération, pour répondre aux défis d'aujourd'hui et préparer les succès de demain.", '/images/uploads/poste-electrique.jpg') +
      section('<div class="grid" style="--min:320px;gap:20px">' + svc.map(function (d) { return domCard(d, true); }).join('') + '</div>') +
      '<section class="section dark">' + contours() + '<div class="container stack" style="position:relative">' + headrow(eyebrow('—', 'Notre méthode') + '<h2 class="h2">Cinq étapes, zéro surprise</h2>') +
      '<ol class="steps">' + D.site.processus.map(function (p, i) { return '<li><b>0' + (i + 1) + '</b><strong>' + esc(p.titre) + '</strong><span>' + esc(p.texte) + '</span></li>'; }).join('') + '</ol></div></section>' + cta();
  };
  function tabs(key, defs) { return '<div class="tabs" role="group">' + defs.map(function (t) { return '<button class="tab' + (state[key] === t[0] ? ' on' : '') + '" aria-pressed="' + (state[key] === t[0]) + '" data-tab="' + key + ':' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>'; }
  P.boutique = function (id) {
    if (id === 'appareils' || id === 'terrains') state.filter = id;
    var items = D.produits.items.filter(function (p) { return p.disponible !== false && (state.filter === 'tous' || p.categorie === state.filter); });
    return banner('Boutique', 'Boutique en ligne', "Appareils topographiques neufs ou d'occasion garantis, et terrains sécurisés. Ajoutez au panier puis envoyez votre commande : nous confirmons la disponibilité, le prix final et le paiement.", '/images/uploads/station-ecran.jpg') +
      section('<div class="headrow" style="align-items:center">' + tabs('filter', [['tous', 'Tout'], ['appareils', 'Appareils'], ['terrains', 'Terrains']]) + '<a class="btn dark" href="#/panier">Voir le panier (' + cartCount() + ')</a></div><div class="grid" style="--min:250px;gap:20px">' + items.map(prodCard).join('') + '</div>');
  };
  P.produit = function (id) {
    var p = prodById(id); if (!p) return notFound();
    return '<section class="section" style="padding-top:clamp(28px,5vw,56px)"><div class="container stack" style="gap:24px"><a class="linkbtn" style="text-decoration:none" href="#/boutique">← Retour à la boutique</a><div class="split" style="align-items:flex-start">' +
      '<div class="up" style="border-radius:24px;overflow:hidden;aspect-ratio:4/3;background:#E8EAF6"><img src="' + esc(p.image) + '" alt="' + esc(p.nom) + '" style="width:100%;height:100%;object-fit:cover;display:block"></div>' +
      '<div class="stack up d1" style="gap:16px"><p class="cat" style="margin:0;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--ind)">' + CATL[p.categorie] + '</p><h1 class="h2" style="font-size:clamp(2.2rem,4.6vw,3.4rem)">' + esc(p.nom) + '</h1>' +
      '<p style="margin:0;font-size:28px;font-weight:700">' + price(p) + '</p><p class="lead" style="font-size:18px">' + esc(p.description) + '</p>' + checklist(POINTS[p.categorie] || []) +
      '<div style="display:flex;flex-wrap:wrap;gap:12px"><button class="btn" data-add="' + esc(p.id) + '">Ajouter au panier</button><a class="btn ghost" href="#/panier">Voir le panier (' + cartCount() + ')</a></div></div></div></div></section>';
  };
  P.panier = function () {
    var ids = Object.keys(cart).filter(function (k) { return prodById(k); });
    var total = 0, allPriced = ids.length > 0;
    var lines = ids.map(function (id) {
      var p = prodById(id), q = cart[id]; if (p.prix > 0) total += p.prix * q; else allPriced = false;
      return '<div class="cartline"><img src="' + esc(p.image) + '" alt=""><div style="flex:1 1 180px;min-width:0"><p style="margin:0;font-weight:700;color:var(--navy)">' + esc(p.nom) + '</p><p style="margin:0;font-size:14px;color:var(--mut)">' +
        (p.prix > 0 ? q + ' × ' + fcfa(p.prix) + ' = ' + fcfa(p.prix * q) : 'Prix sur demande') + '</p></div><div class="qty"><button data-qty="' + esc(id) + ':-1" aria-label="Retirer un exemplaire">−</button><b style="min-width:30px;text-align:center">' + q + '</b><button data-qty="' + esc(id) + ':1" aria-label="Ajouter un exemplaire">+</button></div></div>';
    }).join('');
    var label = allPriced ? 'Total : ' + fcfa(total) : (total ? 'Sous-total : ' + fcfa(total) + ' (reste à confirmer)' : 'Total confirmé par notre équipe');
    var body = ids.length === 0 ? '<div class="empty"><p style="margin:0;font-size:18px">Votre panier est vide.</p>' + btn('Aller à la boutique', '#/boutique') + '</div>' :
      '<div class="split" style="align-items:flex-start"><div class="stack" style="flex:999 1 480px;gap:12px">' + lines + '<button class="linkbtn" data-clear="1" style="align-self:flex-start;text-decoration:underline">Vider le panier</button></div>' +
      '<form class="box" id="orderForm" style="flex:1 1 320px"><p style="margin:0;font-weight:700;font-size:19px">' + label + '</p><label>Votre nom<input name="nom" required></label><label>Votre téléphone<input name="tel" type="tel"></label>' +
      '<label>Mode de paiement souhaité<select name="paiement"><option>Comptant</option><option>Paiement échelonné</option><option>Mobile Money</option><option>Virement bancaire</option></select></label>' +
      '<button class="btn dark block" type="submit">Commander sur WhatsApp</button><p style="margin:0;font-size:14px;color:var(--mut)">Notre équipe vous confirme le prix, la disponibilité et les modalités de paiement.</p></form></div>';
    return '<section class="section" style="padding-top:clamp(28px,5vw,56px)"><div class="container stack" style="gap:24px;max-width:1080px"><a class="linkbtn" style="text-decoration:none" href="#/boutique">← Continuer mes achats</a><h1 class="h2 up">Votre panier (' + cartCount() + ')</h1>' + body + '</div></section>';
  };
  P.terrains = function () {
    var s = D.site;
    return banner('Terrains', 'Terrains sécurisés', 'Des parcelles levées et bornées par nos géomètres, avec ACD ou TF. Paiement comptant ou échelonné selon les sites.', '/images/uploads/drone-lotissement.jpg') +
      section('<div class="grid" style="--min:230px;gap:16px">' + s.terrains_atouts.map(function (t, i) { return '<div class="numcard reveal" style="background:var(--bg);border:none"><b>0' + (i + 1) + '</b><h3>' + esc(t.titre) + '</h3><p>' + esc(t.texte) + '</p></div>'; }).join('') + '</div>' +
        headrow(eyebrow('—', 'Nos sites') + h2('Choisissez votre terrain'), '<a class="btn dark" href="#/panier">Voir le panier (' + cartCount() + ')</a>') +
        '<div class="grid" style="--min:250px;gap:20px">' + D.produits.items.filter(function (p) { return p.categorie === 'terrains' && p.disponible !== false; }).map(prodCard).join('') + '</div>') + cta();
  };
  function numcards(list) { return '<div class="grid" style="--min:240px;gap:18px">' + list.map(function (f, i) { return '<div class="numcard reveal"><b>0' + (i + 1) + '</b><h3>' + esc(f.titre) + '</h3><p>' + esc(f.texte) + '</p></div>'; }).join('') + '</div>'; }

  function testBanner() {
    return '<section class="section" style="padding-top:0"><div class="container"><a class="testband" href="#/test-quantix-land">' +
      '<span class="tb-date"><b>JAN</b><i>2027</i></span><span class="tb-txt"><small>Présentation officielle · Abidjan</small><strong>Découvrez Quantix Land en avant-première</strong><em>Places limitées : inscrivez-vous dès maintenant.</em></span>' +
      '<span class="btn light magnet">Je m’inscris' + ARROW + '</span></a></div></section>';
  }
  P['test-quantix-land'] = function () {
    var opts = function (l) { return l.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join(''); };
    return '<section class="section dark">' + contours() + '<div class="container split" style="position:relative;align-items:flex-start">' +
      '<div class="stack" style="gap:20px;flex:1 1 380px"><p class="crumb kick" style="margin:0;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--lil)"><a href="#/logiciels" style="color:var(--lil);text-decoration:none">Logiciels</a> / Présentation</p>' +
      '<p class="qlword kick" style="font-size:clamp(44px,7vw,80px)"><span>Quantix</span><span>&nbsp;Land</span></p>' +
      '<h1 class="split-h" style="margin:0;font-size:clamp(2rem,4.4vw,3.4rem);line-height:1.05">' + splitWords('Présentation · janvier 2027 · Abidjan') + '</h1>' +
      '<p class="lead kick k2" style="color:#DCE2F0">Découvrez en avant-première notre logiciel de gestion foncière et de lotissements : import de plans DXF, suivi des ventes et des paiements échelonnés, extraits topographiques et reçus automatiques.</p>' +
      '<ul class="checklist kick k3" style="color:#fff"><li>Démonstration en conditions réelles, sur vos propres cas</li><li>Prise en main guidée par notre équipe</li><li>Échanges avec les développeurs et vos retours pris en compte</li><li>Conditions privilégiées pour les participants</li></ul>' +
      '<p style="margin:0;color:#C9D2E3;font-size:15px">Date exacte et lieu communiqués aux inscrits par téléphone, WhatsApp ou e-mail. Places limitées.</p></div>' +
      '<form class="box" id="qlTestForm" name="test-quantix-land" style="flex:999 1 460px;min-width:0;color:var(--ink)">' +
      '<p style="margin:0;font-family:var(--hf);font-weight:600;font-size:26px;color:var(--navy)">Formulaire d’inscription</p>' +
      '<input type="hidden" name="form-name" value="test-quantix-land"><p hidden><label>Ne pas remplir <input name="bot-field"></label></p>' +
      '<div class="grid" style="--min:210px;gap:16px"><label>Nom et prénoms *<input name="nom" required autocomplete="name"></label><label>Téléphone / WhatsApp *<input name="telephone" type="tel" required autocomplete="tel"></label>' +
      '<label>E-mail<input name="email" type="email" autocomplete="email"></label><label>Entreprise / structure<input name="entreprise" autocomplete="organization"></label>' +
      '<label>Fonction<input name="fonction" placeholder="Ex. Géomètre, promoteur, commercial…"></label><label>Ville<input name="ville" placeholder="Ex. Abidjan, Yamoussoukro…"></label>' +
      '<label>Vous êtes *<select name="profil" required>' + opts(['Promoteur immobilier / lotisseur', 'Cabinet de géomètre / topographe', 'Agence immobilière', 'Collectivité / administration', 'Entreprise BTP', 'Particulier', 'Étudiant / formation', 'Autre']) + '</select></label>' +
      '<label>Nombre de participants *<select name="participants" required>' + opts(['1', '2', '3', '4', '5 ou plus']) + '</select></label>' +
      '<label>Disponibilité préférée<select name="disponibilite">' + opts(['Indifférent', 'Matin', 'Après-midi', 'Samedi']) + '</select></label>' +
      '<label>Comment nous avez-vous connus ?<select name="source">' + opts(['Réseaux sociaux', 'Site internet', 'Recommandation', 'Client GeoQuantix', 'Autre']) + '</select></label></div>' +
      '<label>Vos attentes ou questions<textarea name="message" rows="4" placeholder="Ex. nombre de sites et de lots à gérer, besoins particuliers…"></textarea></label>' +
      '<label style="flex-direction:row;align-items:flex-start;gap:10px;font-weight:400"><input type="checkbox" name="accord" value="oui" required style="margin-top:3px;width:18px;height:18px;flex-shrink:0"> J’accepte que GeoQuantix me contacte au sujet de la présentation de Quantix Land.</label>' +
      '<button class="btn block" type="submit">Envoyer mon inscription</button><div id="qlTestOut" role="status"></div></form></div></section>';
  };
  P.logiciels = function () {
    var s = D.site;
    return '<section class="section dark">' + contours() + '<div class="container split" style="position:relative"><div class="stack" style="gap:18px"><p class="crumb up" style="margin:0;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--lil)">Accueil / Logiciels</p>' +
      '<p class="qlword up d1" style="font-size:clamp(48px,8vw,92px)"><span>Quantix</span><span>&nbsp;Land</span></p><h1 class="up d2" style="margin:0;font-family:Inter;font-size:clamp(1.3rem,2.4vw,1.8rem)">Le logiciel de gestion foncière et de lotissements</h1>' +
      '<p class="up d2" style="margin:0;font-size:18px;color:#DCE2F0">' + esc(s.quantix_land_texte) + '</p><div class="up d3" style="display:flex;flex-wrap:wrap;gap:12px"><a class="btn light magnet" href="#/test-quantix-land">S\u2019inscrire à la présentation' + ARROW + '</a><a class="btn ghostlight" href="/telechargement">Télécharger le logiciel' + ARROW + '</a><a class="btn ghostlight" href="#/contact" data-need="Démonstration Quantix Land">Demander une démonstration' + ARROW + '</a>' +
      '<a class="btn ghostlight" href="#/contact" data-need="Logiciel / application sur mesure">Projet sur mesure' + ARROW + '</a></div></div><div style="display:flex;justify-content:center">' + QL_SVG + '</div></div></section>' + '<div style="height:clamp(40px,6vw,72px)"></div>' + testBanner() +
      section(headrow(eyebrow('01', 'Fonctionnalités') + h2('Ce que fait Quantix Land')) + numcards(s.quantix_land_fonctions)) +
      section(headrow(eyebrow('02', 'Sur mesure') + h2("Développement de logiciels et d'applications") + '<p class="lead reveal">Des outils numériques pensés par des géomètres, pour les professionnels du foncier, de la construction et de l\'aménagement.</p>') + numcards(s.sur_mesure), true) + cta();
  };
  P['quantix-ia'] = function () {
    var opts = function (l) { return l.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join(''); };
    var dom = [
      ['Le foncier ivoirien', 'ACD, titre foncier, attestation villageoise, lettre d’attribution, morcellement, mutation : ce que dit le droit ivoirien et les pièces à réunir, étape par étape.'],
      ['Les démarches', 'Quel dossier déposer, auprès de quelle administration, dans quel ordre et avec quels délais.'],
      ['La topographie', 'Bornage, levés, implantation, systèmes de coordonnées, tolérances et calculs : les réponses d’un métier, expliquées simplement.'],
      ['Vos documents', 'Posez une question sur un plan ou un dossier et obtenez une réponse située dans le contexte ivoirien, pas une réponse générique.']
    ];
    var etapes = [
      ['Conception', 'En cours', 'Définition du périmètre, collecte et vérification des sources juridiques et techniques ivoiriennes.'],
      ['Essais internes', '2026 – 2027', 'Mise à l’épreuve sur les dossiers réels traités par nos géomètres.'],
      ['Bêta privée', 'Début 2027', 'Ouverture aux inscrits de la liste d’attente, en priorité aux professionnels.'],
      ['Sortie', 'Mi-2027', 'Mise à disposition générale, en lien avec Quantix Land.']
    ];
    return '<section class="section dark">' + contours() +
      '<div class="container split" style="position:relative;align-items:flex-start">' +
      '<div class="stack" style="gap:20px;flex:1 1 420px">' +
      '<p class="crumb kick" style="margin:0;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--lil)"><a href="#/logiciels" style="color:var(--lil);text-decoration:none">Logiciels</a> / Quantix IA</p>' +
      '<img class="ia-logo kick" src="/images/uploads/quantix-ia-logo.png" alt="Quantix IA" width="163" height="46">' + '<p class="ia-tag kick">En conception · disponible mi-2027</p>' +
      '<p class="qlword kick k2" style="font-size:clamp(44px,7vw,80px)"><span>Quantix</span><span>&nbsp;IA</span></p>' +
      '<h1 class="split-h" style="margin:0;font-family:Inter;font-size:clamp(1.3rem,2.6vw,1.9rem);line-height:1.25">' + splitWords('L’intelligence artificielle spécialisée dans le foncier ivoirien et la topographie') + '</h1>' +
      '<p class="lead kick k2" style="color:#DCE2F0">Une IA formée sur le droit foncier de Côte d’Ivoire et sur le métier de géomètre. Elle répond aux questions que se posent chaque jour les propriétaires, les promoteurs, les cabinets et les administrations — en connaissant le terrain ivoirien, et pas seulement la théorie.</p>' +
      '<div class="kick k3" style="display:flex;flex-wrap:wrap;gap:12px"><a class="btn light magnet" href="#ia-liste">Être prévenu du lancement' + ARROW + '</a><a class="btn ghostlight" href="#/logiciels">Voir Quantix Land' + ARROW + '</a></div>' +
      '<p style="margin:0;color:#9FB0CC;font-size:14px">Produit en cours de conception : les fonctions présentées ici peuvent évoluer d’ici la sortie.</p></div>' +
      '<div style="flex:1 1 380px;display:flex;justify-content:center">' + IA_SVG + '</div></div></section>' +
      section(headrow(eyebrow('01', 'Ce qu’elle saura faire') + h2('Les questions auxquelles elle répondra')) +
        '<div class="grid" style="--min:260px;gap:18px">' + dom.map(function (d, i) {
          return '<div class="numcard reveal"><b>0' + (i + 1) + '</b><h3>' + esc(d[0]) + '</h3><p>' + esc(d[1]) + '</p></div>';
        }).join('') + '</div>') +
      '<section class="section alt"><div class="container stack">' +
      headrow(eyebrow('02', 'Calendrier') + h2('Où en est le projet')) +
      '<ol class="ia-road">' + etapes.map(function (e, i) {
        return '<li class="reveal' + (i === 0 ? ' now' : '') + '"><span class="q">' + esc(e[1]) + '</span><strong>' + esc(e[0]) + '</strong><p>' + esc(e[2]) + '</p></li>';
      }).join('') + '</ol></div></section>' +
      '<section class="section dark" id="ia-liste">' + contours(true) + '<div class="container split" style="position:relative;align-items:flex-start">' +
      '<div class="stack" style="gap:18px;flex:1 1 360px">' + eyebrow('03', 'Liste d’attente') +
      '<h2 class="h2 reveal">Soyez prévenu avant tout le monde</h2>' +
      '<p class="lead reveal" style="color:#DCE2F0">Laissez vos coordonnées : nous vous écrirons à l’ouverture de la bêta privée, puis à la sortie. Les professionnels inscrits sont contactés en premier.</p>' +
      '<ul class="checklist reveal" style="color:#fff"><li>Accès prioritaire à la bêta privée</li><li>Aucune publicité, uniquement les étapes du projet</li><li>Vos besoins pris en compte dans la conception</li><li>Désinscription à tout moment</li></ul></div>' +
      '<form class="box" id="iaForm" name="liste-quantix-ia" style="flex:999 1 440px;min-width:0;color:var(--ink)">' +
      '<p style="margin:0;font-family:var(--hf);font-weight:600;font-size:26px;color:var(--navy)">Rejoindre la liste d’attente</p>' +
      '<input type="hidden" name="form-name" value="liste-quantix-ia"><p hidden><label>Ne pas remplir <input name="bot-field"></label></p>' +
      '<div class="grid" style="--min:210px;gap:16px">' +
      '<label>Nom et prénoms *<input name="nom" required autocomplete="name"></label>' +
      '<label>Téléphone / WhatsApp *<input name="telephone" type="tel" required autocomplete="tel"></label>' +
      '<label>E-mail<input name="email" type="email" autocomplete="email"></label>' +
      '<label>Entreprise / structure<input name="entreprise" autocomplete="organization"></label>' +
      '<label>Ville<input name="ville" placeholder="Ex. Abidjan, Yamoussoukro…"></label>' +
      '<label>Vous êtes *<select name="profil" required>' + opts(['Cabinet de géomètre / topographe', 'Promoteur immobilier / lotisseur', 'Agence immobilière', 'Collectivité / administration', 'Notaire / juriste', 'Entreprise BTP', 'Particulier propriétaire', 'Étudiant / formation', 'Autre']) + '</select></label></div>' +
      '<label>Quelle question aimeriez-vous lui poser ?<textarea name="message" rows="4" placeholder="Ex. comment transformer une ACD en titre foncier, quelle tolérance sur un bornage…"></textarea></label>' +
      '<label style="flex-direction:row;align-items:flex-start;gap:10px;font-weight:400"><input type="checkbox" name="accord" value="oui" required style="margin-top:3px;width:18px;height:18px;flex-shrink:0"> J’accepte que GeoQuantix me contacte au sujet de Quantix IA.</label>' +
      '<button class="btn block" type="submit">M’inscrire à la liste</button><div id="iaOut" role="status"></div></form></div></section>' + cta();
  };
  P.formation = function () {
    var s = D.site;
    return banner('Formation', 'Formation professionnelle', 'Formations qualifiantes de courte et longue durée pour étudiants, techniciens et professionnels.', '/images/uploads/ferroviaire-station.jpg') +
      section('<div class="split" style="align-items:flex-start"><div class="stack" style="flex:999 1 480px;gap:22px">' + eyebrow('01', 'Programme') + h2('Apprendre avec des professionnels du terrain') + checklist(s.formation_points) +
        '<p style="margin:8px 0 0;font-weight:700;color:var(--navy)">Logiciels enseignés</p><div class="chips">' + s.formation_logiciels.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div></div>' +
        '<aside class="panel" style="flex:1 1 320px;padding:0;overflow:hidden"><img src="/images/uploads/niveau-urbain.jpg" alt="" style="width:100%;height:220px;object-fit:cover"><div style="padding:28px;display:flex;flex-direction:column;gap:14px"><h2 style="margin:0;font-size:28px">Inscription</h2><p>' + esc(s.formation_sessions) + '</p>' +
        '<a class="btn light block" href="#/contact" data-need="Formation professionnelle">S\'inscrire' + ARROW + '</a></div></aside></div>') + cta();
  };
  P.actualites = function (id) {
    var all = D.actualites.items;
    if (id) {
      var a = all.filter(function (x) { return x.id === id; })[0]; if (!a) return notFound();
      return '<article class="post"><a class="linkbtn" style="text-decoration:none" href="#/actualites">← Toutes les actualités</a><p class="eyebrow up" style="margin:0">' + esc(NCAT[a.categorie] + (a.date ? ' · ' + a.date : '')) + '</p><h1 class="up d1">' + esc(a.titre) + '</h1>' +
        '<img class="cover up d2" src="' + esc(a.image) + '" alt=""><div class="text up d3">' + (a.paragraphes || []).map(function (x) { return '<p style="margin:0">' + esc(x) + '</p>'; }).join('') + '</div>' +
        (a.lien ? '<div class="empty" style="flex-direction:row;flex-wrap:wrap;justify-content:space-between;align-items:center;background:#0E2747;color:#fff"><p style="margin:0;font-weight:700;font-size:18px">' + esc(a.lien_texte || 'En savoir plus') + '</p>' + btn(a.lien_bouton || 'Continuer', a.lien, 'light magnet') + '</div>' : '') + '<div class="empty" style="flex-direction:row;flex-wrap:wrap;justify-content:space-between;align-items:center"><p style="margin:0;font-weight:700;color:var(--navy);font-size:18px">Une question sur ce sujet ?</p>' + btn('Contactez-nous', '#/contact') + '</div></article>' +
        section(eyebrow('—', 'À lire aussi') + '<div class="grid" style="--min:300px">' + all.filter(function (x) { return x.id !== id; }).slice(0, 3).map(newsCard).join('') + '</div>', true);
    }
    var list = all.filter(function (a) { return state.news === 'tous' || a.categorie === state.news; });
    return banner('Actualités', 'Actualités', 'Les nouvelles de GeoQuantix, nos nouveaux produits et La minute du géomètre : nos conseils pour sécuriser vos projets.', '/images/uploads/implantation-gnss.jpg') +
      section(tabs('news', [['tous', 'Toutes'], ['entreprise', 'Entreprise'], ['produits', 'Produits'], ['minute', 'La minute du géomètre']]) + '<div class="grid" style="--min:320px;gap:24px">' + list.map(newsCard).join('') + '</div>');
  };
  P['a-propos'] = function () {
    var s = D.site;
    return banner("L'entreprise", 'Qui sommes-nous ?', 'GEOQUANTIX SARLU est une entreprise ivoirienne basée à Yamoussoukro, spécialisée dans les services techniques innovants à forte valeur ajoutée.', '/images/uploads/equipe-dos.jpg') +
      section('<div class="split" style="align-items:flex-start"><div class="stack" style="gap:22px">' + eyebrow('01', 'Mot du directeur') + '<blockquote style="margin:0;font-family:var(--hf);font-size:clamp(1.4rem,2.6vw,2rem);line-height:1.35;color:var(--navy)">« ' + esc(s.mot_directeur_citation) + ' »</blockquote>' +
        '<p class="lead">' + esc(s.mot_directeur_texte) + '</p><p style="margin:0;font-weight:700;color:var(--navy)">' + esc(s.directeur_nom) + '<span style="display:block;font-weight:400;color:var(--mut)">' + esc(s.directeur_fonction) + '</span></p></div>' +
        '<div class="stack" style="gap:18px"><div class="panel"><h2 style="margin:0;font-size:26px">Pourquoi choisir GéoQuantix ?</h2>' + s.atouts.map(function (x, i) { return '<p><b style="color:var(--lil)">0' + (i + 1) + '</b>&nbsp; ' + esc(x) + '</p>'; }).join('') + '</div>' +
        '<div class="numcard"><h3>Zone d\'intervention</h3><p>' + esc(s.zone) + '</p></div><div class="numcard"><h3>Nos clients</h3><p>Particuliers, entreprises, ONG, collectivités et projets d\'État.</p></div></div></div>') + cta();
  };
  P.equipe = function () {
    return banner("L'entreprise", 'Notre équipe', 'Techniciens, opérationnels, créatifs et commerciaux : une équipe multidisciplinaire au service de vos projets.', '/images/uploads/equipe-plage.jpg') +
      section('<div class="grid" style="--min:250px">' + D.equipe.items.map(function (m) {
        return '<article class="card"><img src="' + esc(m.photo) + '" alt="Photo de ' + esc(m.nom) + '" style="width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 22%;display:block" loading="lazy"><div class="body"><h3 style="font-size:20px">' + esc(/^\[/.test(m.nom || '[') ? m.poste : m.nom) + '</h3>' + (/^\[/.test(m.nom || '[') ? '' : '<p class="cat" style="text-transform:none;letter-spacing:0;font-size:15px">' + esc(m.poste) + '</p>') + '<p class="desc" style="font-size:15px">' + esc(m.texte) + '</p></div></article>';
      }).join('') + '</div><div class="panel" style="flex-direction:row;flex-wrap:wrap;justify-content:space-between;align-items:center;border-radius:26px"><div><h2 style="margin:0;font-size:clamp(1.8rem,3.4vw,2.6rem)">Envie de nous rejoindre ?</h2><p>Nous accueillons les talents passionnés de topographie, de données et de terrain.</p></div>' + btn('Candidature spontanée', '#/candidature', 'light') + '</div>');
  };
  P.references = function () {
    var q = '<svg width="38" height="30" viewBox="0 0 34 26" aria-hidden="true"><path d="M0 26V14C0 6 4 1 12 0l1 4C8 6 6 9 6 13h6v13zm20 0V14c0-8 4-13 12-14l1 4c-5 2-7 5-7 9h6v13z" fill="#C9C5F2"/></svg>';
    return banner("L'entreprise", 'Ils nous ont fait confiance', "Particuliers, entreprises, ONG, collectivités et projets d'État : ils ont choisi GeoQuantix pour leurs projets, partout en Côte d'Ivoire.", '/images/uploads/poste-electrique.jpg') +
      section(headrow(eyebrow('01', 'Clients et partenaires') + h2('Ils travaillent avec nous')) + logos()) +
      section(headrow(eyebrow('02', 'Témoignages') + h2("Ce qu'ils disent de nous")) + '<div class="grid" style="--min:340px">' + (D.references.temoignages || []).map(function (t) {
        return '<figure class="numcard" style="margin:0;border:none">' + q + '<blockquote style="margin:0;font-size:18px">' + esc(t.texte) + '</blockquote><figcaption style="font-weight:700;color:var(--navy)">' + esc(t.nom) + '<span style="display:block;font-weight:400;color:var(--mut)">' + esc(t.fonction) + '</span></figcaption></figure>';
      }).join('') + '</div>', true) +
      section(headrow(eyebrow('03', 'Présence') + h2('Des références dans tout le pays')) + '<div class="chips">' + D.site.villes.map(function (v) { return '<span class="chip">' + esc(v) + '</span>'; }).join('') + '</div>') + cta();
  };
  P.galerie = function () {
    state.lbItems = D.galerie.items;
    return banner("L'entreprise", 'Nos chantiers en images', "Nos équipes en action : levés, bornage, implantation et nivellement, du terrain nu aux grands chantiers d'infrastructure. Touchez une photo pour l'agrandir.", '/images/uploads/leve-prisme.jpg') + section(gallery(D.galerie.items)) + cta();
  };
  function opts(list, sel) { return list.map(function (x) { return '<option' + (x === sel ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join(''); }
  P.candidature = function () {
    return banner("L'entreprise", 'Candidature spontanée', 'Emploi, stage ou pré-emploi : présentez-vous. Nous étudions chaque candidature avec attention.', '/images/uploads/niveau-urbain.jpg') +
      section('<div class="split" style="align-items:flex-start"><div class="stack" style="flex:1 1 340px;gap:20px">' + eyebrow('—', 'Rejoindre GeoQuantix') + h2('Construisons ensemble') +
        '<p class="lead">Nous recherchons régulièrement des profils en topographie, géomatique, infographie, statistique et commerce.</p>' + checklist(['Techniciens géomètres et topographes', 'Infographistes et dessinateurs DAO', 'Commerciaux (terrains et matériel)', 'Stagiaires et pré-emploi']) +
        '<p class="lead">Après envoi, joignez votre CV dans la conversation WhatsApp ou par e-mail à <strong>' + esc(D.site.emails[0]) + '</strong>.</p></div>' +
        '<form class="box" id="candForm" style="flex:999 1 460px;min-width:0"><div class="grid" style="--min:210px;gap:16px"><label>Nom complet<input name="nom" required></label><label>Téléphone<input name="tel" type="tel" required></label><label>E-mail<input name="email" type="email"></label><label>Ville<input name="ville"></label>' +
        '<label>Poste souhaité<select name="poste">' + opts(D.site.postes) + '</select></label><label>Type de contrat<select name="contrat"><option>Emploi</option><option>Stage</option><option>Pré-emploi</option></select></label></div>' +
        '<label>Diplôme et expérience<input name="diplome" placeholder="Ex. BTS Géomètre-topographe, 2 ans d\'expérience"></label><label>Motivation<textarea name="motivation" rows="5"></textarea></label><label>Votre CV (PDF ou Word)<input name="cv" type="file" accept=".pdf,.doc,.docx"></label>' +
        '<button class="btn block" type="submit">Préparer ma candidature</button><div id="candOut"></div></form></div>');
  };
  P.contact = function () {
    var s = D.site;
    return banner('Contact', 'Parlons de votre projet', "Décrivez votre besoin : votre demande s'ouvre dans WhatsApp, prête à nous être envoyée. Vous pouvez aussi nous appeler.", '/images/uploads/niveau-chantier.jpg') +
      section('<div class="split" style="align-items:flex-start"><div class="stack" style="flex:1 1 320px;gap:26px">' +
        '<div><p class="eyebrow">Téléphone</p>' + s.telephones.map(function (t) { return '<a href="' + tel(t) + '" style="display:block;font-weight:700;font-size:19px;color:var(--navy);text-decoration:none;padding:4px 0">' + esc(t) + '</a>'; }).join('') + '</div>' +
        '<div><p class="eyebrow">E-mail</p>' + s.emails.map(function (m) { return '<a href="mailto:' + esc(m) + '" style="display:block;font-size:17px;padding:2px 0">' + esc(m) + '</a>'; }).join('') + '</div>' +
        '<div><p class="eyebrow">Suivez-nous</p>' + socialLinks('big') + '</div>' +
        '<div><p class="eyebrow">Adresse</p><p style="margin:0;font-size:17px">' + esc(s.adresse) + '<br>' + esc(s.boite_postale) + '</p></div></div>' +
        '<form class="box" id="contactForm" style="flex:999 1 460px;min-width:0"><div class="grid" style="--min:210px;gap:16px"><label>Nom complet<input name="nom" required></label><label>Téléphone<input name="tel" type="tel"></label></div>' +
        '<label>Votre besoin<select name="besoin">' + opts(s.besoins, state.contact.besoin) + '</select></label><label>Message<textarea name="message" rows="5">' + esc(state.contact.message) + '</textarea></label>' +
        '<button class="btn block" type="submit">Envoyer sur WhatsApp</button><p style="margin:0;font-size:14px;color:var(--mut)">Votre message s\'ouvre dans WhatsApp : il vous reste à appuyer sur Envoyer.</p></form></div>');
  };
  function notFound() { return banner('Page introuvable', 'Page introuvable', "Cette page n'existe pas ou a été déplacée.", null) + section(btn("Retour à l'accueil", '#/')); }


  var SOCIAL_ICONS = {
    facebook: '<path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7h3l.5-4h-3.5V9c0-.6.4-1 1-1z" fill="currentColor"/>',
    whatsapp: '<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm0 16.4a7.4 7.4 0 0 1-3.8-1l-.3-.2-2.7.7.7-2.6-.2-.3A7.4 7.4 0 1 1 12 19.4zm4.1-5.5c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6 6 0 0 1-3-2.6c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.4a.8.8 0 0 0-.6.3 2.5 2.5 0 0 0-.8 1.9 4.4 4.4 0 0 0 .9 2.3 10 10 0 0 0 3.9 3.4c1.4.6 2 .7 2.7.6.4-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1l-.5-.2z" fill="currentColor"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/>',
    linkedin: '<path d="M4.5 9h3.2v11H4.5zM6.1 3.5a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zM10 9h3v1.5c.5-.9 1.7-1.8 3.4-1.8 3.4 0 4.1 2.2 4.1 5.2V20h-3.2v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H10z" fill="currentColor"/>',
    youtube: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z" fill="currentColor"/>',
    tiktok: '<path d="M16.6 3h-3.3v12.2a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .8.1V9.1a6.1 6.1 0 1 0 5.3 6V9.2a7.6 7.6 0 0 0 4.4 1.4V7.3A4.3 4.3 0 0 1 16.6 3z" fill="currentColor"/>'
  };
  var SOCIAL_NAMES = { facebook: 'Facebook', whatsapp: 'WhatsApp', instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube', tiktok: 'TikTok' };
  function socialLinks(cls) {
    var s = D.site;
    return '<div class="social ' + (cls || '') + '">' + ['facebook', 'whatsapp', 'instagram', 'linkedin', 'youtube', 'tiktok'].map(function (k) {
      var url = k === 'whatsapp' ? wa('Bonjour GeoQuantix, ') : s[k];
      if (!url) return '';
      return '<a href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="GeoQuantix sur ' + SOCIAL_NAMES[k] + '" title="' + SOCIAL_NAMES[k] + '" class="so so-' + k + '"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' + SOCIAL_ICONS[k] + '</svg></a>';
    }).join('') + '</div>';
  }
  // ---------- en-tête et pied de page
  function header(route) {
    var cur = PARENT[route] || route;
    var s = D.site;
    var desk = NAV.map(function (n, gi) {
      if (!n[2]) return '<a class="navlink' + (cur === n[0] ? ' on' : '') + '" href="#/' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '><span data-scr>' + n[1] + '</span></a>';
      return '<div class="dd"><button class="navlink' + (cur === n[0] ? ' on' : '') + '" data-dd="' + gi + '" aria-expanded="false" aria-haspopup="true"><span data-scr>' + n[1] + '</span><i class="chev" aria-hidden="true"></i></button>' +
        '<div class="ddmenu"><div class="dd-media"><img src="/images/uploads/' + n[3] + '.jpg" alt="" loading="lazy"><span>' + n[1] + '</span></div><div class="dd-list">' +
        n[2].map(function (c, k) { return '<a href="' + (c[0].charAt(0) === '/' ? c[0] : '#/' + c[0]) + '" style="--k:' + k + '"><b>0' + (k + 1) + '</b><span>' + c[1] + '<small>' + c[2] + '</small></span></a>'; }).join('') + '</div></div></div>';
    }).join('');
    var mob = '<a class="' + (route === '' ? 'on' : '') + '" href="#/">Accueil</a>' + NAV.map(function (n) {
      if (!n[2]) return '<a class="' + (cur === n[0] ? 'on' : '') + '" href="#/' + n[0] + '">' + n[1] + '</a>';
      return '<details' + (cur === n[0] ? ' open' : '') + '><summary>' + n[1] + '</summary>' + n[2].map(function (c) { return '<a class="sub' + ((route + (parse().id ? '/' + parse().id : '')) === c[0] ? ' on' : '') + '" href="' + (c[0].charAt(0) === '/' ? c[0] : '#/' + c[0]) + '">' + c[1] + '</a>'; }).join('') + '</details>';
    }).join('');
    return '<div class="progress" id="progress"></div><div class="topbar"><div class="container"><span class="tb-live"><i></i>' + esc(s.adresse) + '</span><span>' + s.telephones.slice(0, 2).map(function (t) { return '<a href="' + tel(t) + '">' + esc(t) + '</a>'; }).join('') + '<a href="mailto:' + esc(s.emails[0]) + '">' + esc(s.emails[0]) + '</a>' + socialLinks('top') + '</span></div></div>' +
      '<header class="site"><div class="container bar"><a class="logo" href="#/" aria-label="GeoQuantix, accueil"><img src="/images/uploads/logo-geoquantix.png" alt="GeoQuantix" width="1400" height="379"></a>' +
      '<nav class="main" aria-label="Navigation principale">' + desk + '</nav><div class="actions"><a class="cartbtn" href="#/panier" aria-label="Panier"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h12L22 7H6.2"/></svg><b id="cartCount">' + cartCount() + '</b></a>' +
      '<a class="btn desk magnet" style="padding:13px 20px;font-size:14px" href="#/contact">Devis gratuit</a><button class="burger" data-burger="1" aria-label="Ouvrir le menu" aria-expanded="' + state.menu + '"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg></button></div></div>' +
      '<nav class="mobilenav' + (state.menu ? ' open' : '') + '" aria-label="Menu mobile">' + mob + '<a class="btn block" style="margin-top:16px;color:#fff;border:none" href="#/contact">Demander un devis gratuit</a>' + socialLinks('big') + '</nav></header>';
  }
  function footer() {
    var s = D.site;
    var flat = [];
    var seen = {}; NAV.forEach(function (n) { (n[2] || [n]).forEach(function (c) { if (!seen[c[0]]) { seen[c[0]] = 1; flat.push(c); } }); });
    var social = socialLinks('foot');
    return '<footer class="site">' + contours(true) + '<div class="container" style="position:relative"><div class="cols"><div><p class="logo foot" style="margin:0 0 16px"><img src="/images/uploads/logo-geoquantix-blanc.png" alt="GeoQuantix" width="1400" height="379"></p><p style="margin:0">Topographie, équipements, terrains, logiciels et formation. ' + esc(s.slogan) + '.</p>' + '<p style="margin:18px 0 8px;color:#fff;font-weight:700">Suivez-nous</p>' + social + '</div>' +
      '<div><h4>Liens utiles</h4><div class="foot-links">' + [['services', 'Nos services'], ['boutique', 'Boutique'], ['terrains', 'Terrains'], ['logiciels', 'Quantix Land'], ['/telechargement', 'Télécharger Quantix Land'], ['quantix-ia', 'Quantix IA'], ['formation', 'Formation'], ['actualites', 'Actualités'], ['a-propos', 'À propos'], ['candidature', 'Recrutement']].map(function (n) { return '<a href="' + (n[0].charAt(0) === '/' ? n[0] : '#/' + n[0]) + '">' + n[1] + '</a>'; }).join('') + '</div></div>' +
      '<div><h4>Contact</h4>' + s.telephones.map(function (t) { return '<a href="' + tel(t) + '" style="display:block;padding:2px 0">' + esc(t) + '</a>'; }).join('') + s.emails.map(function (m) { return '<a href="mailto:' + esc(m) + '" style="display:block;padding:2px 0">' + esc(m) + '</a>'; }).join('') + '<p>' + esc(s.adresse) + '<br>' + esc(s.boite_postale) + '</p></div>' +
      '<div><h4>Un projet ?</h4><p>Devis gratuit et réponse rapide.</p>' + btn('Demander un devis', '#/contact', 'light') + '</div></div>' +
      '<div class="legal"><span>© ' + new Date().getFullYear() + ' ' + esc(s.nom) + '. Tous droits réservés.</span><span>www.geoquantix.com</span></div></div></footer>' +
      '<a class="fab" href="' + wa('Bonjour GeoQuantix, ') + '" target="_blank" rel="noopener" aria-label="Nous écrire sur WhatsApp"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.3A8.5 8.5 0 1 1 21 12z"/></svg><span>WhatsApp</span></a>' +
      '<div class="lightbox" id="lb" role="dialog" aria-modal="true"><button class="close" data-lbclose="1" aria-label="Fermer">×</button><img id="lbImg" alt=""><p id="lbCap"></p><div class="nav"><button data-lbstep="-1" aria-label="Photo précédente">←</button><button data-lbstep="1" aria-label="Photo suivante">→</button></div></div>' +
      '<div class="toast" id="toast" role="status"></div>';
  }

  // ---------- rendu et routage
  var SEO = {
    '': ['Topographie, matériel topographique et terrains en Côte d’Ivoire', 'GEOQUANTIX SARLU à Yamoussoukro : topographie, bornage, lotissement, vente et location de matériel topographique (GNSS, stations totales, drones), terrains sécurisés avec ACD ou titre foncier, logiciel Quantix Land et formation, partout en Côte d’Ivoire.'],
    services: ['Services de topographie et de géomatique en Côte d’Ivoire', 'Levés topographiques, bornage, lotissement, implantation, SIG, statistique appliquée et agronomie : les domaines de compétences de GeoQuantix, partout en Côte d’Ivoire.'],
    boutique: ['Matériel topographique à vendre en Côte d’Ivoire : GNSS, stations totales, drones', 'Boutique GeoQuantix : récepteurs GNSS RTK, stations totales, niveaux, scanners 3D, drones et accessoires, neufs ou d’occasion garantis, et terrains sécurisés en Côte d’Ivoire.'],
    produit: ['Produit', ''],
    panier: ['Panier', 'Votre panier GeoQuantix.'],
    terrains: ['Terrains à vendre avec ACD ou titre foncier en Côte d’Ivoire', 'Parcelles levées et bornées par nos géomètres à Yamoussoukro, Jacqueville, Grand-Lahou, Bouaké, Taabo et Dabou. ACD ou TF, paiement comptant ou échelonné.'],
    logiciels: ['Quantix Land : logiciel de gestion foncière et de lotissements', 'Quantix Land, le logiciel de gestion foncière et de lotissements conçu par des géomètres : plans DXF, ventes, paiements échelonnés, extraits topographiques et reçus automatiques. Windows et Mac.'],
    'quantix-ia': ['Quantix IA : l’intelligence artificielle du foncier ivoirien', 'Quantix IA, l’intelligence artificielle spécialisée dans les questions foncières en Côte d’Ivoire et la topographie. En conception, disponible mi-2027 : inscrivez-vous sur la liste d’attente.'],
    'test-quantix-land': ['Présentation de Quantix Land à Abidjan, janvier 2027', 'Assistez à la présentation officielle de Quantix Land, le logiciel de gestion foncière et de lotissements, à Abidjan en janvier 2027. Places limitées, inscription en ligne.'],
    formation: ['Formation en topographie, SIG, AutoCAD et Covadis en Côte d’Ivoire', 'Formations qualifiantes en topographie, SIG et DAO/CAO : AutoCAD, Covadis, QGIS, Civil 3D. Ateliers de terrain pour étudiants, techniciens et professionnels.'],
    actualites: ['Actualités et conseils du géomètre', 'Nouvelles de GeoQuantix, nouveaux produits et La minute du géomètre : bornage, GNSS RTK et sécurisation foncière en Côte d’Ivoire.'],
    'a-propos': ['À propos de GEOQUANTIX SARLU, entreprise de topographie à Yamoussoukro', 'GEOQUANTIX SARLU est une entreprise ivoirienne basée à Yamoussoukro : topographie, géomatique, équipements, terrains, logiciels et formation pour les particuliers, les entreprises et les projets d’État.'],
    equipe: ['Notre équipe de géomètres et de techniciens', 'Techniciens géomètres, opérationnels et commerciaux : l’équipe GeoQuantix au service de vos projets en Côte d’Ivoire.'],
    references: ['Références et clients', 'Entreprises, collectivités et particuliers qui ont confié leurs projets de topographie à GeoQuantix en Côte d’Ivoire.'],
    galerie: ['Galerie : nos chantiers de topographie en images', 'Levés, implantations, bornages et vues aériennes par drone : les chantiers de GeoQuantix en images.'],
    candidature: ['Recrutement : candidature spontanée', 'Rejoignez GeoQuantix : géomètres, topographes, dessinateurs DAO, commerciaux, stagiaires. Envoyez votre candidature spontanée.'],
    contact: ['Contact et devis gratuit, topographie à Yamoussoukro', 'Contactez GeoQuantix : Morofé, derrière l’hôtel GCD, Yamoussoukro. Téléphone 05 75 66 82 79, WhatsApp, info@geoquantix.com. Devis gratuit et réponse rapide.']
  };
  function parse() {
    var src = /^#\//.test(location.hash) ? location.hash.replace(/^#\//, '') : location.pathname.replace(/^\/+|\/+$/g, '').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
    var h = src.split('#')[0].split('/');
    return { route: h[0] || '', id: decodeURIComponent(h[1] || '') };
  }
  function setMeta(r) {
    var m = SEO[r.route], t = m ? m[0] : 'Page introuvable', d = m ? m[1] : '', it;
    if (r.id) {
      if (r.route === 'services') { it = (D.services.items || []).filter(function (x) { return x.id === r.id; })[0]; if (it) { t = it.titre + ' en Côte d’Ivoire'; d = it.resume + ' GeoQuantix, Yamoussoukro : devis gratuit, intervention partout en Côte d’Ivoire.'; } }
      else if (r.route === 'produit') { it = prodById(r.id); if (it) { t = it.nom + (it.categorie === 'terrains' ? ' : terrain à vendre' : ' : vente en Côte d’Ivoire'); d = it.description; } }
      else if (r.route === 'actualites') { it = (D.actualites.items || []).filter(function (x) { return x.id === r.id; })[0]; if (it) { t = it.titre; d = it.resume; } }
    }
    document.title = r.route === '' ? 'GeoQuantix | ' + t : t + ' | GeoQuantix';
    var path = '/' + (r.route ? r.route + (r.id ? '/' + encodeURIComponent(r.id) : '') : '');
    var md = document.querySelector('meta[name="description"]'); if (md && d) md.setAttribute('content', d);
    var cn = document.getElementById('canon'); if (cn) cn.setAttribute('href', 'https://geoquantix.com' + path);
    var og = document.querySelector('meta[property="og:title"]'); if (og) og.setAttribute('content', document.title);
    var ou = document.querySelector('meta[property="og:url"]'); if (ou) ou.setAttribute('content', 'https://geoquantix.com' + path);
    var rb = document.getElementById('robots'); if (rb) rb.setAttribute('content', (m && r.route !== 'panier') ? 'index,follow' : 'noindex,follow');
    return path;
  }
  function render(keepScroll) {
    var r = parse();
    var fn = P[r.route] || notFound;
    var frag = /^#\//.test(location.hash) ? location.hash.slice(2).split('#')[1] : '';
    state.lbItems = [];
    app.innerHTML = header(r.route) + '<main id="main">' + fn(r.id) + '</main>' + footer();
    var path = setMeta(r);
    try { if (location.protocol !== 'file:' && (/^#\//.test(location.hash) || location.pathname !== path)) history.replaceState(null, '', path); } catch (e) {}
    if (!keepScroll) window.scrollTo(0, 0);
    Motion.mount();
    if (frag) { var el = document.getElementById(frag); if (el) setTimeout(function () { el.scrollIntoView(); }, 60); }
  }
  function observe() {
    var els = app.querySelectorAll('.reveal, .grid > *');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { var t = en.target; t.classList.add('in'); io.unobserve(t); setTimeout(function () { t.classList.remove('reveal', 'in'); t.style.transitionDelay = ''; }, 1300); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e, i) { e.classList.add('reveal'); e.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(e); });
  }
  function toast(msg) {
    var t = document.getElementById('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }
  function openLb(i) {
    var items = state.lbItems; if (!items.length) return;
    state.lb = (i + items.length) % items.length;
    var g = items[state.lb];
    document.getElementById('lbImg').src = g.image; document.getElementById('lbImg').alt = g.legende;
    document.getElementById('lbCap').textContent = g.legende + ' · ' + (state.lb + 1) + ' / ' + items.length;
    document.getElementById('lb').classList.add('open');
  }


  // ======================= MOTION ENGINE =======================
  var Motion = (function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var vh = window.innerHeight, sy = window.scrollY, lastY = sy, velo = 0;
    var parallax = [], hs = null, velEls = [], io = null, ticking = false;
    var mouse = { x: innerWidth / 2, y: innerHeight / 2 };

    function revealSetup() {
      var els = app.querySelectorAll('.reveal, .grid > *, .mask, .split-h, .h2, .eyebrow, .checklist li');
      if (io) io.disconnect();
      if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { var t = en.target; (t._kids || [t]).forEach(function (k) { k.classList.add('in'); }); io.unobserve(t); } });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
      els.forEach(function (e, i) {
        if (e.closest('.hero') || e.closest('.banner')) { e.classList.add('in'); return; }
        e.classList.add('rv'); e.style.setProperty('--d', ((i % 4) * 80) + 'ms');
        if (e.classList.contains('mask')) { var par = e.parentNode; par._kids = (par._kids || []).concat(e); if (par._kids.length === 1) io.observe(par); }
        else io.observe(e);
      });
    }
    function splitH2() {
      app.querySelectorAll('.h2:not(.done)').forEach(function (h) {
        if (h.closest('.hero')) return;
        var html = h.innerHTML.split(/(<br\s*\/?>)/i).map(function (part) {
          if (/^<br/i.test(part)) return part;
          var tmp = document.createElement('div'); tmp.innerHTML = part;
          return Array.prototype.map.call(tmp.childNodes, function (n) {
            if (n.nodeType === 3) return n.textContent.split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) || !w ? w : '<span class="sw"><span class="swi">' + esc(w) + '</span></span>'; }).join('');
            return '<span class="sw"><span class="swi">' + n.outerHTML + '</span></span>';
          }).join('');
        }).join('');
        h.innerHTML = html; h.classList.add('done');
        Array.prototype.forEach.call(h.querySelectorAll('.swi'), function (x, i) { x.style.setProperty('--i', i); });
      });
    }
    function collect() {
      parallax = Array.prototype.map.call(app.querySelectorAll('[data-speed]'), function (el) { return { el: el, k: parseFloat(el.getAttribute('data-speed')) || 0 }; });
      velEls = Array.prototype.slice.call(app.querySelectorAll('[data-velo] .track'));
      var h = app.querySelector('[data-hs]');
      hs = h ? { el: h, track: h.querySelector('[data-hs-track]'), bar: h.querySelector('[data-hs-bar]'), n: h.querySelector('[data-hs-n]'), cards: h.querySelectorAll('.hs-card') } : null;
      if (hs) sizeHS();
    }
    function sizeHS() {
      if (!hs) return;
      var dist = hs.track.scrollWidth - innerWidth + 48;
      hs.dist = Math.max(0, dist);
      hs.el.style.height = (innerHeight + hs.dist) + 'px';
    }
    function frame() {
      ticking = false;
      sy = window.scrollY; var dy = sy - lastY; lastY = sy;
      velo += (dy - velo) * 0.12;
      var prog = document.getElementById('progress');
      if (prog) { var h = document.documentElement; prog.style.transform = 'scaleX(' + (sy / Math.max(1, h.scrollHeight - h.clientHeight)) + ')'; }
      var hdr = document.querySelector('header.site');
      if (hdr) hdr.classList.toggle('scrolled', sy > 40);
      document.body.classList.toggle('scrolled-page', sy > 60);
      if (!reduce) {
        for (var i = 0; i < parallax.length; i++) {
          var p = parallax[i], r = p.el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          var c = (r.top + r.height / 2 - vh / 2);
          p.el.style.transform = 'translate3d(0,' + (-c * p.k).toFixed(1) + 'px,0)';
        }
        var sk = Math.max(-12, Math.min(12, velo * 0.25));
        velEls.forEach(function (t) { t.parentNode.style.transform = 'skewX(' + (-sk).toFixed(2) + 'deg)'; });
      }
      if (hs) {
        var top = hs.el.getBoundingClientRect().top;
        var pr = Math.min(1, Math.max(0, -top / Math.max(1, hs.dist)));
        hs.track.style.transform = 'translate3d(' + (-pr * hs.dist).toFixed(1) + 'px,0,0)';
        if (hs.bar) hs.bar.style.transform = 'scaleX(' + pr + ')';
        var idx = Math.min(hs.cards.length, Math.floor(pr * hs.cards.length) + 1);
        if (hs.n) hs.n.textContent = (idx < 10 ? '0' : '') + idx;
        Array.prototype.forEach.call(hs.cards, function (c) {
          var rr = c.getBoundingClientRect(); var d = (rr.left + rr.width / 2 - innerWidth / 2) / innerWidth;
          var im = c.firstChild; if (im) im.style.transform = 'scale(1.18) translate3d(' + (d * -60).toFixed(1) + 'px,0,0)';
        });
      }
      if (Math.abs(velo) > 0.1) req();
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

    // ---- curseur futuriste : réticule de visée + traînée lumineuse + coordonnées
    var cur, ring, lbl, coord, trail, tctx, pts = [], rx = mouse.x, ry = mouse.y, bursts = [];
    function cursorInit() {
      if (!fine || reduce || cur) return;
      trail = document.createElement('canvas'); trail.className = 'cur-trail'; document.body.appendChild(trail); tctx = trail.getContext('2d');
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var fit = function () { trail.width = innerWidth * dpr; trail.height = innerHeight * dpr; tctx.setTransform(dpr, 0, 0, dpr, 0, 0); }; fit(); addEventListener('resize', fit);
      cur = document.createElement('div'); cur.className = 'cur-dot';
      ring = document.createElement('div'); ring.className = 'cur-ring';
      ring.innerHTML = '<i class="t t1"></i><i class="t t2"></i><i class="t t3"></i><i class="t t4"></i><span></span>';
      lbl = ring.querySelector('span');
      document.body.appendChild(cur); document.body.appendChild(ring); document.body.classList.add('has-cur');
      addEventListener('mousemove', function (e) {
        mouse.x = e.clientX; mouse.y = e.clientY;
        cur.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
        pts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      }, { passive: true });
      addEventListener('mousedown', function (e) { ring.classList.add('down'); bursts.push({ x: e.clientX, y: e.clientY, t: performance.now() }); });
      addEventListener('mouseup', function () { ring.classList.remove('down'); });
      document.addEventListener('mouseleave', function () { document.body.classList.add('cur-out'); });
      document.addEventListener('mouseenter', function () { document.body.classList.remove('cur-out'); });
      (function loop(now) {
        rx += (mouse.x - rx) * 0.18; ry += (mouse.y - ry) * 0.18;
        ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
        tctx.clearRect(0, 0, innerWidth, innerHeight);
        pts = pts.filter(function (p) { return now - p.t < 380; });
        for (var i = 1; i < pts.length; i++) {
          var a = 1 - (now - pts[i].t) / 380;
          tctx.strokeStyle = 'rgba(142,134,240,' + (a * 0.85).toFixed(3) + ')'; tctx.lineWidth = a * 3.2; tctx.lineCap = 'round';
          tctx.shadowColor = 'rgba(142,134,240,.9)'; tctx.shadowBlur = 12 * a;
          tctx.beginPath(); tctx.moveTo(pts[i - 1].x, pts[i - 1].y); tctx.lineTo(pts[i].x, pts[i].y); tctx.stroke();
        }
        bursts = bursts.filter(function (b) { return now - b.t < 520; });
        bursts.forEach(function (b) {
          var p = (now - b.t) / 520, e = 1 - Math.pow(1 - p, 3), r = 6 + e * 46, al = (1 - p) * (1 - p);
          tctx.shadowColor = 'rgba(107,91,255,.9)'; tctx.shadowBlur = 16 * al;
          tctx.strokeStyle = 'rgba(160,170,255,' + (al * 0.9).toFixed(3) + ')';
          tctx.lineWidth = 2.2 * (1 - p) + 0.4;
          tctx.beginPath(); tctx.arc(b.x, b.y, r, 0, Math.PI * 2); tctx.stroke();
          tctx.shadowBlur = 0;
          tctx.strokeStyle = 'rgba(34,211,238,' + (al * 0.55).toFixed(3) + ')'; tctx.lineWidth = 1;
          tctx.beginPath(); tctx.arc(b.x, b.y, r * 0.62, 0, Math.PI * 2); tctx.stroke();
        });
        requestAnimationFrame(loop);
      })(performance.now());
      document.addEventListener('mouseover', function (e) {
        var t = e.target.closest('a,button,.tile,.domcard,.card .media,.hs-card,input,select,textarea,summary');
        var label = t && (t.classList.contains('tile') || t.classList.contains('hs-card')) ? 'Voir' : (t && t.classList.contains('domcard') ? 'Explorer' : (t && t.classList.contains('testband') ? 'S’inscrire' : ''));
        ring.className = 'cur-ring' + (t ? ' hot' : '') + (label ? ' lab' : '') + (t && /INPUT|SELECT|TEXTAREA/.test(t.tagName) ? ' text' : '');
        lbl.textContent = label;
      });
    }
    // ---- texte qui se décode (effet terminal)
    var GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/<>_-+=';
    function scramble(el, dur) {
      if (reduce || el._scr) return; el._scr = 1;
      var txt = el._txt || (el._txt = el.textContent), t0 = performance.now(); dur = dur || 900;
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur), n = Math.floor(p * txt.length), out = '';
        for (var i = 0; i < txt.length; i++) out += i < n || txt[i] === ' ' || txt[i] === '·' ? txt[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        el.textContent = out;
        if (p < 1) requestAnimationFrame(step); else { el.textContent = txt; el._scr = 0; }
      })(t0);
    }
    function scrambleSetup() {
      if (reduce || !('IntersectionObserver' in window)) return;
      var io2 = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { scramble(x.target, 1000); io2.unobserve(x.target); } }); }, { threshold: 0.5 });
      app.querySelectorAll('.eyebrow, .tb-txt small, .card .cat').forEach(function (e) { if (!e.children.length) io2.observe(e); });
      app.querySelectorAll('.navlink [data-scr]').forEach(function (n) { n.parentNode.addEventListener('mouseenter', function () { scramble(n, 420); }); });
    }
    // ---- constellation GNSS dans le héros
    var constelRAF = 0;
    function constellation() {
      cancelAnimationFrame(constelRAF);
      var c = app.querySelector('[data-constel]'); if (!c || reduce) return;
      var ctx = c.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), W, H, P = [];
      var size = function () { var r = c.getBoundingClientRect(); W = r.width; H = r.height; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
      size(); addEventListener('resize', size);
      var N = innerWidth < 700 ? 34 : 70;
      for (var i = 0; i < N; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6, sat: Math.random() < .12 });
      var hero = c.parentNode, mx = -999, my = -999;
      hero.addEventListener('mousemove', function (e) { var r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
      hero.addEventListener('mouseleave', function () { mx = my = -999; });
      (function draw(now) {
        if (!c.isConnected) return;
        var r = c.getBoundingClientRect(); if (r.bottom < 0) { constelRAF = requestAnimationFrame(draw); return; }
        ctx.clearRect(0, 0, W, H);
        for (var i = 0; i < P.length; i++) {
          var p = P[i]; p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
          var dx = mx - p.x, dy = my - p.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 180) { p.x += dx * .004; p.y += dy * .004; }
          for (var j = i + 1; j < P.length; j++) {
            var q = P[j], ex = p.x - q.x, ey = p.y - q.y, e2 = ex * ex + ey * ey;
            if (e2 < 15000) { ctx.strokeStyle = 'rgba(195,203,255,' + (0.22 * (1 - e2 / 15000)).toFixed(3) + ')'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
          }
          if (d < 180) { ctx.strokeStyle = 'rgba(142,134,240,' + (0.6 * (1 - d / 180)).toFixed(3) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mx, my); ctx.stroke(); }
          ctx.fillStyle = p.sat ? '#fff' : 'rgba(195,203,255,.8)';
          ctx.beginPath(); ctx.arc(p.x, p.y, p.sat ? p.r + 1.2 : p.r, 0, Math.PI * 2); ctx.fill();
          if (p.sat) { var pulse = (now / 1600 + i) % 1; ctx.strokeStyle = 'rgba(255,255,255,' + (0.5 * (1 - pulse)).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, 3 + pulse * 16, 0, Math.PI * 2); ctx.stroke(); }
        }
        constelRAF = requestAnimationFrame(draw);
      })(performance.now());
    }
    // ---- bandeau de données satellite
    function ticker() {
      var el = app.querySelector('[data-ticker]'); if (!el) return;
      var msgs = ['RTK FIX · 34 SAT · PDOP 0.8', 'PRÉCISION H ±8 mm · V ±15 mm', 'BASE GQ-01 · LIAISON RADIO OK', 'LEVÉ EN COURS · 1 284 POINTS', 'DRONE · ORTHOPHOTO 2 cm/px'], k = 0;
      clearInterval(ticker._t); ticker._t = setInterval(function () { if (!el.isConnected) return clearInterval(ticker._t); k = (k + 1) % msgs.length; el._txt = msgs[k]; el.textContent = msgs[k]; scramble(el, 600); }, 2800);
    }
    function magnets() {
      if (!fine || reduce) return;
      app.querySelectorAll('.magnet').forEach(function (b) {
        b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); var x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; b.style.transform = 'translate(' + x * 0.25 + 'px,' + y * 0.35 + 'px)'; });
        b.addEventListener('mouseleave', function () { b.style.transform = ''; });
      });
      app.querySelectorAll('.tilt, .domcard, .card').forEach(function (c) {
        c.addEventListener('mousemove', function (e) { var r = c.getBoundingClientRect(); var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg'); c.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg'); c.style.setProperty('--mx', ((x + .5) * 100).toFixed(1) + '%'); c.style.setProperty('--my', ((y + .5) * 100).toFixed(1) + '%'); });
        c.addEventListener('mouseleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
      });
      var hero = app.querySelector('[data-hero]');
      if (hero) hero.addEventListener('mousemove', function (e) {
        var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
        var c = hero.querySelector('.contours'); if (c) c.style.translate = (x * -40) + 'px ' + (y * -30) + 'px';
        var inr = hero.querySelector('.inner'); if (inr) inr.style.translate = (x * 12) + 'px ' + (y * 8) + 'px';
      });
    }
    function clock() {
      var el = app.querySelector('[data-clock]'); if (!el) return;
      var f = function () { var d = new Date(); el.textContent = 'Yamoussoukro · ' + d.toLocaleTimeString('fr-FR', { timeZone: 'Africa/Abidjan', hour: '2-digit', minute: '2-digit', second: '2-digit' }); };
      f(); clearInterval(clock._t); clock._t = setInterval(f, 1000);
    }
    function videos() {
      app.querySelectorAll('video').forEach(function (v) { v.muted = true; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); });
    }
    function mount() {
      vh = innerHeight; lastY = scrollY;
      splitH2(); collect(); revealSetup(); magnets(); clock(); videos(); scrambleSetup(); constellation(); ticker(); req();
      document.body.classList.remove('is-leaving'); document.body.classList.add('is-entering');
      setTimeout(function () { document.body.classList.remove('is-entering'); }, 900);
    }
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', function () { vh = innerHeight; sizeHS(); req(); });
    cursorInit();
    return { mount: mount, reduce: reduce };
  })();

  // ---- écran d'ouverture (une fois par visite)
  function intro(done) {
    var seen = false; try { seen = sessionStorage.getItem('gq-intro') === '1'; } catch (e) {}
    if (seen || Motion.reduce) { done(); return; }
    try { sessionStorage.setItem('gq-intro', '1'); } catch (e) {}
    var el = document.createElement('div'); el.className = 'intro';
    el.innerHTML = '<svg class="intro-lines" viewBox="0 0 760 560" aria-hidden="true"><g fill="none" stroke="#CFCCC6" stroke-width="1.4"><path d="M380 40 C540 20 700 140 670 290 C640 440 480 530 330 495 C180 460 110 330 155 205 C190 105 270 55 380 40 Z"/><path d="M383 95 C505 80 625 170 605 285 C585 400 465 460 345 438 C225 416 175 318 210 228 C238 152 295 108 383 95 Z"/><path d="M388 150 C470 140 555 200 543 283 C531 366 450 403 365 390 C280 377 248 307 270 245 C290 190 330 158 388 150 Z"/><path d="M393 205 C442 200 495 235 488 284 C481 333 433 353 383 345 C335 337 315 298 330 262 C344 230 362 210 393 205 Z"/></g></svg>' +
      '<div class="intro-logo"><span class="g">Geo</span><span class="q">Quantix</span><i></i></div><p class="intro-tag">Précision · Innovation · Engagement</p><div class="intro-meta"><span data-n>000</span><span>Calibrage du terrain</span></div><div class="intro-panel"></div>';
    document.body.appendChild(el); document.body.classList.add('locked'); done();
    var n = el.querySelector('[data-n]'), t0 = performance.now(), D_ = 1900;
    (function tick(t) { var p = Math.min(1, (t - t0) / D_); var e = 1 - Math.pow(1 - p, 3); n.textContent = String(Math.round(e * 100)).padStart(3, '0'); if (p < 1) requestAnimationFrame(tick); })(t0);
    setTimeout(function () { el.classList.add('out'); setTimeout(function () { document.body.classList.remove('locked'); }, 350); }, D_ + 250);
    setTimeout(function () { el.remove(); }, D_ + 1500);
  }

  // ---- transition entre les pages : trait lumineux + fondu
  var beam = document.createElement('div'); beam.className = 'pbeam'; document.body.appendChild(beam);
  function transitionTo(cb) {
    if (Motion.reduce) { cb(); return; }
    beam.classList.remove('run'); void beam.offsetWidth; beam.classList.add('run');
    app.classList.add('leaving');
    setTimeout(function () { cb(); app.classList.remove('leaving'); }, 170);
    setTimeout(function () { beam.classList.remove('run'); }, 900);
  }

  // ---------- événements
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-add],[data-qty],[data-clear],[data-tab],[data-dd],[data-burger],[data-lb],[data-lbclose],[data-lbstep],[data-need]');
    if (!el) { if (!ev.target.closest('.dd')) document.querySelectorAll('.dd.open').forEach(function (d) { d.classList.remove('open'); }); return; }
    if (el.dataset.add) { cart[el.dataset.add] = (cart[el.dataset.add] || 0) + 1; saveCart(); document.getElementById('cartCount').textContent = cartCount(); toast(prodById(el.dataset.add).nom + ' ajouté au panier'); return; }
    if (el.dataset.qty) { var q = el.dataset.qty.split(':'); cart[q[0]] = (cart[q[0]] || 0) + Number(q[1]); if (cart[q[0]] <= 0) delete cart[q[0]]; saveCart(); render(true); return; }
    if (el.dataset.clear) { cart = {}; saveCart(); render(true); return; }
    if (el.dataset.tab) { var t = el.dataset.tab.split(':'); state[t[0]] = t[1]; render(true); return; }
    if (el.dataset.dd) { var dd = el.parentNode, op = !dd.classList.contains('open'); document.querySelectorAll('.dd.open').forEach(function (d) { d.classList.remove('open'); }); dd.classList.toggle('open', op); el.setAttribute('aria-expanded', op); return; }
    if (el.dataset.burger) { state.menu = !state.menu; document.querySelector('.mobilenav').classList.toggle('open', state.menu); el.setAttribute('aria-expanded', state.menu); return; }
    if (el.dataset.lb) { openLb(Number(el.dataset.lb)); return; }
    if (el.dataset.lbclose) { document.getElementById('lb').classList.remove('open'); return; }
    if (el.dataset.lbstep) { openLb(state.lb + Number(el.dataset.lbstep)); return; }
    if (el.dataset.need) { state.contact = { besoin: el.dataset.need, message: el.dataset.need === 'Démonstration Quantix Land' ? 'Je souhaite une démonstration de Quantix Land.' : '' }; }
  });
  document.addEventListener('keydown', function (ev) {
    var lb = document.getElementById('lb');
    if (!lb || !lb.classList.contains('open')) return;
    if (ev.key === 'Escape') lb.classList.remove('open');
    if (ev.key === 'ArrowRight') openLb(state.lb + 1);
    if (ev.key === 'ArrowLeft') openLb(state.lb - 1);
  });
  document.addEventListener('submit', function (ev) {
    var f = ev.target; ev.preventDefault();
    var v = function (n) { return (f.elements[n] && f.elements[n].value || '').trim(); };
    if (f.id === 'iaForm') {
      var oIa = document.getElementById('iaOut'), bIa = f.querySelector('button[type=submit]');
      var recapIa = 'Liste d\u2019attente \u2014 Quantix IA\nNom : ' + v('nom') + '\nT\u00e9l. : ' + v('telephone') + (v('email') ? '\nE-mail : ' + v('email') : '') + (v('entreprise') ? '\nStructure : ' + v('entreprise') : '') + (v('ville') ? '\nVille : ' + v('ville') : '') + '\nProfil : ' + v('profil') + (v('message') ? '\nQuestion : ' + v('message') : '');
      bIa.disabled = true; bIa.textContent = 'Envoi en cours\u2026';
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString() })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          oIa.innerHTML = '<div class="result"><p style="font-weight:700;color:#1F8A4C;font-size:17px">Merci ' + esc(v('nom')) + ', vous \u00eates sur la liste.</p><p>Nous vous \u00e9crirons \u00e0 l\u2019ouverture de la b\u00eata priv\u00e9e, puis \u00e0 la sortie de Quantix IA, pr\u00e9vue mi-2027.</p><a class="btn dark" target="_blank" rel="noopener" href="' + wa(recapIa) + '">Nous \u00e9crire sur WhatsApp</a></div>';
          f.querySelectorAll('input,select,textarea,button').forEach(function (x) { x.disabled = true; });
        })
        .catch(function () {
          bIa.disabled = false; bIa.textContent = 'M\u2019inscrire \u00e0 la liste';
          oIa.innerHTML = '<div class="result"><p style="font-weight:700">L\u2019envoi n\u2019a pas abouti.</p><p>Envoyez vos coordonn\u00e9es directement par WhatsApp.</p><a class="btn dark" target="_blank" rel="noopener" href="' + wa(recapIa) + '">Envoyer sur WhatsApp</a></div>';
        });
      return;
    }
    if (f.id === 'qlTestForm') {
      var out = document.getElementById('qlTestOut'), b = f.querySelector('button[type=submit]');
      var recap = 'Inscription — présentation de Quantix Land (janvier 2027, Abidjan)\nNom : ' + v('nom') + '\nTél. : ' + v('telephone') + (v('email') ? '\nE-mail : ' + v('email') : '') + (v('entreprise') ? '\nEntreprise : ' + v('entreprise') : '') + (v('fonction') ? '\nFonction : ' + v('fonction') : '') + (v('ville') ? '\nVille : ' + v('ville') : '') + '\nProfil : ' + v('profil') + '\nParticipants : ' + v('participants') + '\nDisponibilité : ' + v('disponibilite') + (v('message') ? '\nMessage : ' + v('message') : '');
      var waBtn = '<a class="btn dark" target="_blank" rel="noopener" href="' + wa(recap) + '">Confirmer aussi sur WhatsApp</a>';
      b.disabled = true; b.textContent = 'Envoi en cours…';
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString() })
        .then(function (r) { if (!r.ok) throw new Error(r.status); out.innerHTML = '<div class="result"><p style="font-weight:700;color:#1F8A4C;font-size:17px">Merci ' + esc(v('nom')) + ', votre inscription est enregistrée.</p><p>Nous vous recontacterons pour vous confirmer la date et le lieu de la présentation à Abidjan.</p><div>' + waBtn + '</div></div>'; f.querySelectorAll('input,select,textarea').forEach(function (x) { if (x.type !== 'hidden') x.disabled = true; }); b.textContent = 'Inscription envoyée'; })
        .catch(function () { b.disabled = false; b.textContent = 'Envoyer mon inscription'; out.innerHTML = '<div class="result"><p style="font-weight:700">L\u2019envoi n\u2019a pas abouti.</p><p>Envoyez votre inscription directement sur WhatsApp :</p><div>' + waBtn + '</div></div>'; });
      return;
    }
    if (f.id === 'contactForm') {
      window.open(wa('Bonjour GeoQuantix,\nNom : ' + v('nom') + (v('tel') ? '\nTél. : ' + v('tel') : '') + '\nBesoin : ' + v('besoin') + (v('message') ? '\n' + v('message') : '')), '_blank', 'noopener');
    } else if (f.id === 'orderForm') {
      var lines = Object.keys(cart).filter(prodById).map(function (k) { return '- ' + cart[k] + ' × ' + prodById(k).nom; }).join('\n');
      window.open(wa('Bonjour GeoQuantix, je souhaite commander :\n' + lines + '\nNom : ' + v('nom') + (v('tel') ? '\nTél. : ' + v('tel') : '') + '\nPaiement souhaité : ' + v('paiement') + '\nMerci de me confirmer le prix et la disponibilité.'), '_blank', 'noopener');
    } else if (f.id === 'candForm') {
      var cv = f.elements.cv.files && f.elements.cv.files[0];
      var text = 'Candidature spontanée — GeoQuantix\nNom : ' + v('nom') + '\nTél. : ' + v('tel') + (v('email') ? '\nE-mail : ' + v('email') : '') + (v('ville') ? '\nVille : ' + v('ville') : '') + '\nPoste : ' + v('poste') + ' (' + v('contrat') + ')' + (v('diplome') ? '\nDiplôme / expérience : ' + v('diplome') : '') + (v('motivation') ? '\nMotivation : ' + v('motivation') : '');
      document.getElementById('candOut').innerHTML = '<div class="result"><p>' + esc(text) + '</p><p style="color:var(--ind);font-weight:700">Pensez à joindre votre CV' + (cv ? ' (' + esc(cv.name) + ')' : '') + ' dans le message.</p><div style="display:flex;flex-wrap:wrap;gap:10px">' +
        '<a class="btn dark" target="_blank" rel="noopener" href="' + wa(text) + '">Envoyer sur WhatsApp</a><a class="btn ghost" href="mailto:' + esc(D.site.emails[0]) + '?subject=' + encodeURIComponent('Candidature spontanée — ' + v('poste')) + '&body=' + encodeURIComponent(text) + '">Envoyer par e-mail</a></div></div>';
    }
  });
  var lastRoute = parse().route;
  window.addEventListener('hashchange', function () { state.menu = false; state.dd = false; var r = parse().route; if (r === lastRoute && !parse().id) { render(); return; } lastRoute = r; transitionTo(render); });
  window.addEventListener('popstate', function () { if (/^#/.test(location.hash)) return; state.menu = false; state.dd = false; lastRoute = parse().route; render(); });

  // ---------- chargement du contenu
  var FILES = ['site', 'services', 'produits', 'actualites', 'equipe', 'galerie', 'references'];
  Promise.all(FILES.map(function (f) { return fetch('/content/' + f + '.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }); }))
    .then(function (res) { FILES.forEach(function (f, i) { D[f] = res[i]; }); intro(function () { render(); }); })
    .catch(function () { app.innerHTML = '<p style="padding:40px;font-family:sans-serif">Le contenu du site n\'a pas pu être chargé. Rechargez la page.</p>'; });
})();
