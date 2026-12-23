/* 8° Guerreros del Pensamiento: app del alumno.
   Modos: Estudio, Entrenamiento, Juego (niveles hasta Guerrero del Pensamiento) y Taller con nota. */
(function () {
  var app = document.getElementById('app');
  var P = null;                       // progreso del alumno actual
  var GAME_ORDER = [];                // todos los katas del juego, en orden
  UNIDADES.forEach(function (u) { u.katas.forEach(function (k) { GAME_ORDER.push({ k: k, u: u }); }); });

  /* Ids estables y frecuencia de conjuntos de alternativas (para saber qué se mezcla) */
  var FREQ = {};
  Object.keys(KATAS).forEach(function (kid) {
    KATAS[kid].items.forEach(function (it, i) {
      it.id = kid + ':' + i;
      if (it.t === 'opt') { var key = it.opts.join('|'); FREQ[key] = (FREQ[key] || 0) + 1; }
    });
  });
  function mezclable(it) { return it.opts.length > 2 && FREQ[it.opts.join('|')] === 1; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ordenOpts(it) { var idx = it.opts.map(function (_, i) { return i; }); return mezclable(it) ? shuffle(idx) : idx; }

  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function save() { Store.guardar(); }
  function limpiar() { app.innerHTML = ''; window.scrollTo(0, 0); document.body.classList.remove('en-quiz'); document.body.classList.remove('con-menu'); var sd = document.getElementById('side'); if (sd) sd.innerHTML = ''; }
  document.addEventListener('click', function () { SFX.unlock(); }, { once: true });
  (function brasas() { var c = document.getElementById('brasas'); if (!c) return; for (var i = 0; i < 22; i++) { var e = document.createElement('span'); e.style.cssText = 'left:' + ((Math.random() * 100) | 0) + '%;--d:' + (9 + Math.random() * 12).toFixed(1) + 's;--w:' + (-Math.random() * 18).toFixed(1) + 's;--s:' + (2 + Math.random() * 3).toFixed(1) + 'px;--x:' + ((Math.random() * 120 - 60) | 0) + 'px'; c.appendChild(e); } })();

  /* ---------- rango, XP, avatar ---------- */
  function rango() { return rangoDe(P); }
  function accDesbloqueado(a) { return P.xp >= a.xp; }
  function avatarHTML(opts) {
    var r = rango(), fin = P.final && P.final.done;
    var o = Object.assign({}, P.avatar);
    var tier = fin ? 6 : Math.max(0, RANGOS.indexOf(r));
    return AVATAR.svg(o, r.color, { tier: tier, aura: fin || (opts && opts.aura), espada: P.avatar.espada && nivelesSuperados(P) >= 17 || fin });
  }
  function ganarXP(n) { P.xp += n; }

  /* ---------- menú lateral y cabecera ---------- */
  var NAV = [
    ['inicio', 'inicio', 'Inicio', function () { inicio(); }],
    ['estudio', 'estudio', 'Estudio', function () { estudio(); }],
    ['entrenar', 'entrenar', 'Entrenar', function () { entrenar(); }],
    ['juego', 'juego', 'Juego', function () { juego(); }],
    ['taller', 'taller', 'Taller', function () { tallerMenu(); }],
    ['avatar', 'avatar', 'Mi avatar', function () { irAvatar(); }],
    ['reporte', 'reporte', 'Mi reporte', function () { reporte(); }]
  ];
  function activoDe(t) {
    t = t || '';
    if (/Estudio/.test(t)) return 'estudio'; if (/Entrenamiento/.test(t)) return 'entrenar';
    if (/Juego|^Nivel/.test(t)) return 'juego'; if (/avatar/i.test(t)) return 'avatar';
    if (/Taller/i.test(t)) return 'taller'; if (/reporte/i.test(t)) return 'reporte'; if (t === 'Inicio') return 'inicio';
    return '';
  }
  function menu(titulo) {
    var side = document.getElementById('side'); if (!side) return;
    var r = rango(), perf = Store.perfil(), act = activoDe(titulo), xpNivel = P.xp % 150;
    side.innerHTML = '';
    side.appendChild(h('div', { class: 'side-brand' }, [h('span', { class: 'sello', html: EMBLEMA(false) }), h('div', {}, [h('b', {}, ['Guerreros']), h('small', {}, ['del Pensamiento'])])]));
    side.appendChild(h('div', { class: 'side-perfil', onclick: function () { irAvatar(); } }, [
      h('div', { class: 'side-av', html: avatarHTML() }),
      h('div', { class: 'side-quien' }, [
        h('span', { class: 'who-name' }, [perf ? perf.nombre.split(' ')[0] : '']),
        h('span', { class: 'who-rank' }, [r.nombre]),
        h('div', { class: 'belt-mini', style: 'background:' + r.color }, []),
        h('div', { class: 'xpbar' }, [h('i', { style: 'width:' + (xpNivel / 150 * 100) + '%' })]),
        h('span', { class: 'who-xp' }, ['Nivel ' + nivelJugador(P.xp) + ' · ' + P.xp + ' XP'])
      ])
    ]));
    var nav = h('nav', { class: 'side-nav' });
    NAV.forEach(function (n) {
      nav.appendChild(h('button', { class: 'nav-it' + (n[0] === act ? ' on' : ''), onclick: function () { SFX.click(); n[3](); } }, [
        h('span', { class: 'nav-k', html: ICO(n[1]) }), h('span', { class: 'nav-t' }, [n[2]])
      ]));
    });
    side.appendChild(nav);
    side.appendChild(h('div', { class: 'side-foot' }, [
      h('button', { class: 'nav-mini', title: 'Sonido', onclick: function (e) { var m = SFX.toggle(); e.currentTarget.textContent = m ? 'Sonido: no' : 'Sonido: sí'; } }, [SFX.isMute() ? 'Sonido: no' : 'Sonido: sí']),
      h('button', { class: 'nav-mini', onclick: function () { entrada(); } }, ['Salir'])
    ]));
    document.body.classList.add('con-menu');
  }
  function barra(titulo, volver) {
    var r = rango();
    menu(titulo);
    return h('div', { class: 'topbar' }, [
      volver ? h('button', { class: 'btn small ghost', onclick: volver }, ['← Volver']) : h('span'),
      h('div', { class: 'tb-center' }, [h('strong', {}, [titulo || ''])]),
      h('div', { class: 'tb-chip' }, [r.cinta + ' · Nv ' + nivelJugador(P.xp)])
    ]);
  }

  /* ---------- pantalla de entrada ---------- */
  function entrada() {
    var cu = CURSOS.deUrl(); if (cu) { try { localStorage.setItem('samurais8_curso_pend', JSON.stringify(cu)); } catch (e) {} }
    limpiar(); Store.salir(); P = null;
    app.appendChild(h('div', { class: 'hero-title' }, [
      h('div', { class: 'emblema', html: EMBLEMA(true) }),
      h('p', { class: 'sobre' }, ['Filosofía · 8° básico']),
      h('h1', {}, ['Guerreros del Pensamiento']),
      h('div', { class: 'orn' }, [h('i'), h('b', {}, ['◆']), h('i')]),
      h('p', { class: 'lema' }, ['Entrena la mente. Busca la verdad. Conquista la vida buena.'])
    ]));
    var perfs = Store.perfiles(), ids = Object.keys(perfs);
    var caja = h('div', { class: 'panel' });
    if (G.disponible()) {
      caja.appendChild(h('button', { class: 'btn big', onclick: entrarGoogle }, ['Entrar con mi cuenta del colegio (Google)']));
      caja.appendChild(h('p', { class: 'muted small center' }, ['Así tu progreso queda guardado y puedes seguir desde tu casa.']));
    } else {
      caja.appendChild(h('p', { class: 'aviso' }, ['La cuenta Google del colegio aún no está activada. Por ahora tu progreso se guarda solo en este computador.']));
    }
    if (ids.length) {
      caja.appendChild(h('h3', {}, ['¿Quién entra?']));
      var lista = h('div', { class: 'perfiles' });
      ids.forEach(function (id) {
        var pf = perfs[id];
        lista.appendChild(h('button', { class: 'perfil', onclick: function () { Store.entrar(id, id.indexOf('g_') === 0); P = Store.prog(); inicio(); } }, [
          h('span', { class: 'pf-name' }, [pf.nombre]), h('span', { class: 'muted small' }, [pf.curso || ''])
        ]));
      });
      caja.appendChild(lista);
    }
    caja.appendChild(h('button', { class: 'btn ghost', onclick: nuevoPerfil }, ['＋ Nuevo perfil en este computador']));
    app.appendChild(caja);
    app.appendChild(h('p', { class: 'muted small center' }, ['Profesor: ', h('a', { href: 'profesor.html' }, ['panel del profesor'])]));
  }

  function entrarGoogle() {
    var msg = h('p', { class: 'aviso' }, ['Conectando con Google…']);
    app.appendChild(msg);
    G.login().then(function (u) {
      var id = 'g_' + u.id;
      if (!Store.perfiles()[id]) Store.crear({ id: id, nombre: u.nombre, curso: '', email: u.email, creado: Date.now() });
      Store.entrar(id, true); P = Store.prog();
      return G.cargarProgreso().then(function (rem) { Store.fusionar(rem); P = Store.prog(); });
    }).then(function () {
      var perf = Store.perfil();
      if (!perf.curso) return pedirCurso(); else inicio();
    }).catch(function (e) { msg.textContent = 'No se pudo entrar: ' + e.message; msg.className = 'error'; });
  }
  /* Campo de curso: código del profesor (o enlace) o, si no tiene, el nombre del curso. */
  function campoCurso(actual) {
    var pend = CURSOS.deUrl() || (function () { try { return JSON.parse(localStorage.getItem('samurais8_curso_pend')); } catch (e) { return null; } })();
    var cod = h('input', { type: 'text', placeholder: 'Pega aquí el código o enlace de tu curso', autocomplete: 'off' });
    var libre = h('input', { type: 'text', placeholder: 'Por ejemplo 8°A', autocomplete: 'off' });
    var info = h('p', { class: 'muted small' });
    if (pend) { cod.value = CURSOS.codificar(pend); }
    function leer() {
      var c = CURSOS.decodificar(cod.value);
      info.textContent = c ? '✔ Curso ' + c.c + (c.n ? ' · profesor/a ' + c.n : '') : (cod.value.trim() ? 'Ese código no es válido.' : '');
      info.className = c || !cod.value.trim() ? 'muted small' : 'error';
      return c;
    }
    cod.addEventListener('input', leer);
    var el = h('div', {}, [h('label', {}, ['Código de curso (te lo da tu profesor) ', cod]), info,
      h('label', {}, ['Si no tienes código, escribe tu curso ', libre])]);
    leer();
    return { el: el, valor: function () {
      var c = CURSOS.decodificar(cod.value);
      if (c) return { curso: c.c, info: c };
      if (cod.value.trim()) return { error: 'El código de curso no es válido.' };
      if (libre.value.trim().length >= 2) return { curso: libre.value.trim(), info: null };
      return { error: 'Escribe el código de tu curso o el nombre de tu curso.' };
    } };
  }
  function pedirCurso() {
    limpiar();
    var cc = campoCurso(), err = h('p', { class: 'error' });
    app.appendChild(h('div', { class: 'panel' }, [
      h('h2', {}, ['¡Bienvenido, ' + Store.perfil().nombre.split(' ')[0] + '!']),
      cc.el, err,
      h('button', { class: 'btn', onclick: function () {
        var v = cc.valor(); if (v.error) { err.textContent = v.error; return; }
        Store.actualizarPerfil(Store.id(), { curso: v.curso, cursoInfo: v.info }); inicio();
      } }, ['Entrar'])
    ]));
  }

  function nuevoPerfil() {
    limpiar();
    var nombre = h('input', { type: 'text', placeholder: 'Nombre y apellido', autocomplete: 'off' });
    var cc = campoCurso();
    var err = h('p', { class: 'error' });
    app.appendChild(h('div', { class: 'panel' }, [
      h('h2', {}, ['Nuevo guerrero']),
      h('label', {}, ['Nombre ', nombre]), cc.el, err,
      h('div', { class: 'row' }, [
        h('button', { class: 'btn ghost', onclick: entrada }, ['Volver']),
        h('button', { class: 'btn', onclick: function () {
          var v = cc.valor();
          if (nombre.value.trim().length < 3) { err.textContent = 'Escribe tu nombre y apellido.'; return; }
          if (v.error) { err.textContent = v.error; return; }
          var id = 'l_' + Date.now().toString(36);
          Store.crear({ id: id, nombre: nombre.value.trim(), curso: v.curso, cursoInfo: v.info, creado: Date.now() });
          Store.entrar(id, false); P = Store.prog(); Store.guardar(); irAvatar(true);
        } }, ['Crear mi guerrero'])
      ])
    ]));
  }

  /* ---------- inicio ---------- */
  function inicio() {
    limpiar();
    app.appendChild(barra('Inicio'));
    var r = rango(), sup = nivelesSuperados(P);
    var total = GAME_ORDER.length;
    var camino = h('div', { class: 'camino' });
    RANGOS.concat([RANGO_FINAL]).forEach(function (x, ix) {
      var lograda = (x === RANGO_FINAL) ? !!(P.final && P.final.done) : sup >= x.n;
      camino.appendChild(h('span', { class: 'cam-it' + (lograda ? ' on' : '') + (x.cinta === r.cinta ? ' act' : ''), title: x.cinta }, [
        h('i', { style: 'background:' + x.color }), h('em', {}, [x.cinta])
      ]));
    });
    app.appendChild(h('div', { class: 'home-hero' }, [
      h('div', { class: 'home-av', html: avatarHTML() }),
      h('div', { class: 'home-info' }, [
        h('h2', {}, [Store.perfil().nombre.split(' ')[0] + ', ' + r.nombre]),
        h('div', { class: 'belt-chip', style: 'background:' + r.color + ';color:' + (r.color === '#111111' || r.color === '#7a4a21' || r.color === '#2f6fd0' ? '#fff' : '#111') }, ['Escudo ' + r.cinta.toLowerCase()]),
        h('p', { class: 'muted' }, [sup + ' de ' + total + ' niveles superados · ' + P.xp + ' XP']),
        h('div', { class: 'progress' }, [h('i', { style: 'width:' + (sup / total * 100) + '%' })]),
        camino,
        h('button', { class: 'btn ghost small', onclick: irAvatar }, ['Cambiar mi avatar'])
      ])
    ]));
    var modos = h('div', { class: 'modos' });
    function modo(icono, titulo, desc, fn, cls) {
      modos.appendChild(h('button', { class: 'modo ' + (cls || ''), onclick: function () { SFX.click(); fn(); } }, [
        h('span', { class: 'm-agua', html: ICO(icono) }), h('span', { class: 'm-ico', html: ICO(icono) }), h('span', { class: 'm-tit' }, [titulo]), h('span', { class: 'm-desc' }, [desc])
      ]));
    }
    modo('estudio', 'Modo Estudio', 'Lee las ideas clave y repasa con tarjetas.', estudio);
    modo('entrenar', 'Modo Entrenamiento', 'Práctica libre y repaso de lo que más te cuesta.', entrenar);
    modo('juego', 'Modo Juego', 'Supera los niveles de las 3 unidades y llega a Guerrero del Pensamiento.', juego, 'principal');
    modo('taller', 'Taller con nota', 'Solo en clase, con el código de tu profesor.', tallerMenu);
    app.appendChild(modos);
    app.appendChild(h('div', { class: 'row center' }, [
      h('button', { class: 'btn ghost small', onclick: reporte }, ['Mi reporte y envío al profesor']),
      h('button', { class: 'btn ghost small solo-movil', onclick: function (e) { e.currentTarget.textContent = SFX.toggle() ? 'Sonido: no' : 'Sonido: sí'; } }, [SFX.isMute() ? 'Sonido: no' : 'Sonido: sí']),
      h('button', { class: 'btn ghost small solo-movil', onclick: function () { entrada(); } }, ['Salir'])
    ]));
  }

  /* ---------- Modo Estudio ---------- */
  function unidadAbierta(u) { return CONFIG.DESBLOQUEO[u.id] !== false; }
  function estudio() {
    limpiar();
    app.appendChild(barra('Modo Estudio', inicio));
    UNIDADES.forEach(function (u) {
      var panel = h('div', { class: 'panel unidad', style: 'border-color:' + u.color }, [h('h3', {}, [u.titulo]), h('p', { class: 'muted' }, [u.lema])]);
      if (!unidadAbierta(u)) { panel.appendChild(h('p', { class: 'aviso' }, ['Esta unidad se abrirá cuando la veamos en clase.'])); app.appendChild(panel); return; }
      var grid = h('div', { class: 'chips' });
      u.katas.forEach(function (k) {
        grid.appendChild(h('button', { class: 'chip', onclick: function () { SFX.click(); estudiarKata(k, u); } }, [KATAS[k].titulo]));
      });
      panel.appendChild(grid); app.appendChild(panel);
    });
  }
  function estudiarKata(kid, u) {
    limpiar();
    var k = KATAS[kid];
    app.appendChild(barra('Estudio', estudio));
    var card = h('div', { class: 'panel' }, [h('h2', {}, [k.titulo]), h('div', { class: 'intro', html: k.intro })]);
    card.appendChild(h('p', { class: 'muted small' }, ['Toca una tarjeta para ver la respuesta y la explicación.']));
    k.items.forEach(function (it) {
      if (it.t !== 'opt') return;
      var rsp = it.opts[it.ok];
      var cuerpo = h('div', { class: 'flip-back hidden' }, [h('p', { class: 'flip-ans' }, ['✔ ' + rsp]), h('p', { class: 'muted' }, [it.why])]);
      var t = h('div', { class: 'flip', onclick: function () { cuerpo.classList.toggle('hidden'); SFX.click(); } }, [h('p', { class: 'flip-q' }, [it.q]), cuerpo]);
      card.appendChild(t);
    });
    card.appendChild(h('div', { class: 'row' }, [
      h('button', { class: 'btn', onclick: function () { jugarItems(k.items.filter(function (i) { return i.t === 'opt'; }), { titulo: k.titulo, modo: 'practica', volver: function () { estudiarKata(kid, u); } }); } }, ['Practicar este desafío'])
    ]));
    app.appendChild(card);
  }

  /* ---------- Modo Entrenamiento ---------- */
  function poolUnidades(ids) {
    var pool = [];
    UNIDADES.forEach(function (u) {
      if (ids.indexOf(u.id) < 0 || !unidadAbierta(u)) return;
      u.katas.forEach(function (k) { KATAS[k].items.forEach(function (it) { if (it.t === 'opt') pool.push(it); }); });
    });
    return pool;
  }
  function pesoItem(it) { var s = P.items[it.id]; var box = s ? s.b : 0; return (s ? 4 - box : 3) + (s && s.ko ? 1 : 0); }
  function elegirPonderado(pool, n) {
    var res = [], copia = pool.slice();
    while (res.length < n && copia.length) {
      var tot = copia.reduce(function (a, it) { return a + pesoItem(it); }, 0), r = Math.random() * tot, i = 0;
      for (; i < copia.length; i++) { r -= pesoItem(copia[i]); if (r <= 0) break; }
      res.push(copia.splice(Math.min(i, copia.length - 1), 1)[0]);
    }
    return res;
  }
  function entrenar() {
    limpiar();
    app.appendChild(barra('Modo Entrenamiento', inicio));
    var seleccion = {}; UNIDADES.forEach(function (u) { seleccion[u.id] = unidadAbierta(u); });
    var panel = h('div', { class: 'panel' }, [
      h('h2', {}, ['Práctica libre']),
      h('p', { class: 'muted' }, ['Preguntas al azar. Las que más fallas aparecen más seguido. No cuenta para nota.'])
    ]);
    var checks = h('div', { class: 'chips' });
    UNIDADES.forEach(function (u) {
      var ab = unidadAbierta(u);
      var b = h('button', { class: 'chip' + (seleccion[u.id] ? ' on' : ''), disabled: ab ? false : 'disabled', onclick: function () { seleccion[u.id] = !seleccion[u.id]; b.classList.toggle('on'); } }, [(ab ? '' : 'Cerrada · ') + u.corto + ' · ' + u.titulo.split('·')[1].trim()]);
      checks.appendChild(b);
    });
    panel.appendChild(checks);
    var nSel = h('select', {}, [5, 10, 15, 20].map(function (n) { return h('option', { value: n, selected: n === 10 ? 'selected' : false }, [n + ' preguntas']); }));
    panel.appendChild(h('label', {}, ['Cantidad ', nSel]));
    var err = h('p', { class: 'error' });
    panel.appendChild(err);
    panel.appendChild(h('button', { class: 'btn big', onclick: function () {
      var ids = Object.keys(seleccion).filter(function (k) { return seleccion[k]; });
      var pool = poolUnidades(ids);
      if (!pool.length) { err.textContent = 'Elige al menos una unidad.'; return; }
      var n = +nSel.value; jugarItems(elegirPonderado(pool, n), { titulo: 'Entrenamiento', modo: 'entrena', volver: entrenar, otra: function () { return elegirPonderado(pool, n); } });
    } }, ['¡A entrenar!']));
    // resumen de dominio
    var vistos = 0, dom = 0;
    Object.keys(P.items).forEach(function (id) { vistos++; if (P.items[id].b >= 3) dom++; });
    var pr = P.practica;
    panel.appendChild(h('p', { class: 'muted small' }, ['Has respondido ' + pr.preguntas + ' preguntas (' + (pr.preguntas ? Math.round(pr.aciertos / pr.preguntas * 100) : 0) + '% de aciertos). Dominas ' + dom + ' de ' + vistos + ' vistas · mejor racha: ' + pr.mejorRacha + '.']));
    app.appendChild(panel);
  }

  /* ---------- Modo Juego ---------- */
  function estrellas(n) { return '★'.repeat(n) + '☆'.repeat(3 - n); }
  function superado(kid) { return P.niv[kid] && P.niv[kid].best >= 70; }
  function nivelAbierto(idx) {
    var e = GAME_ORDER[idx];
    if (!unidadAbierta(e.u)) return false;
    return idx === 0 || superado(GAME_ORDER[idx - 1].k) || superado(e.k);
  }
  function jefeAbierto() { return GAME_ORDER.every(function (e) { return superado(e.k); }); }
  function juego() {
    limpiar();
    app.appendChild(barra('Modo Juego', inicio));
    var idx = 0, actualMarcado = false;
    UNIDADES.forEach(function (u) {
      var panel = h('div', { class: 'panel unidad', style: 'border-color:' + u.color }, [h('h3', {}, [u.titulo]), h('p', { class: 'muted' }, [u.lema])]);
      var ruta = h('div', { class: 'ruta' });
      u.katas.forEach(function (kid) {
        var i = idx++, ab = nivelAbierto(i), info = P.niv[kid], hecho = superado(kid), actual = ab && !hecho && !actualMarcado; if (actual) actualMarcado = true;
        var nodo = h('button', { class: 'nodo' + (actual ? ' actual' : '') + (hecho ? ' hecho' : '') + (ab ? '' : ' bloq'), disabled: ab ? false : 'disabled', onclick: function () { SFX.click(); nivelIntro(i); } }, [
          ab ? h('span', { class: 'n-num' }, [String(i + 1)]) : h('span', { class: 'n-num', html: ICO('candado') }),
          h('span', { class: 'n-tit' }, [KATAS[kid].titulo.replace(/^Desafío \d · /, '')]),
          h('span', { class: 'n-est' }, [hecho ? estrellas(info.stars) : (ab ? 'Por superar' : '')])
        ]);
        ruta.appendChild(nodo);
      });
      panel.appendChild(ruta); app.appendChild(panel);
    });
    var ab = jefeAbierto();
    app.appendChild(h('div', { class: 'panel jefe' + (ab ? '' : ' bloq') }, [
      h('h3', {}, ['Prueba del Maestro']),
      h('p', { class: 'muted' }, ['18 preguntas de las 3 unidades. Necesitas 80% para recibir el escudo negro y el título de Guerrero del Pensamiento.']),
      ab ? h('button', { class: 'btn big', onclick: function () { pruebaMaestro(); } }, [P.final && P.final.done ? 'Repetir la prueba' : 'Enfrentar al Maestro'])
         : h('p', { class: 'aviso' }, ['Supera los ' + GAME_ORDER.length + ' niveles para desbloquearla (' + nivelesSuperados(P) + '/' + GAME_ORDER.length + ').'])
    ]));
  }
  function nivelIntro(i) {
    limpiar();
    var e = GAME_ORDER[i], k = KATAS[e.k], info = P.niv[e.k];
    app.appendChild(barra('Nivel ' + (i + 1), juego));
    var card = h('div', { class: 'panel' }, [
      h('h2', {}, [k.titulo.replace(/^Desafío \d · /, '')]), h('div', { class: 'intro', html: k.intro }),
      h('p', { class: 'muted' }, [info ? 'Tu mejor resultado: ' + info.best + '% ' + estrellas(info.stars) : 'Necesitas 70% para superar el nivel.'])
    ]);
    card.appendChild(h('div', { class: 'row' }, [
      h('button', { class: 'btn', onclick: function () { nivelJugar(i); } }, [info ? 'Jugar de nuevo' : '¡Comenzar!'])
    ]));
    app.appendChild(card);
  }
  function nivelJugar(i) {
    var e = GAME_ORDER[i], k = KATAS[e.k];
    jugarItems(k.items.filter(function (x) { return x.t === 'opt'; }), {
      titulo: 'Nivel ' + (i + 1) + ' · ' + k.titulo.replace(/^Desafío \d · /, ''), modo: 'nivel', kata: e.k, idx: i, umbral: 70, volver: juego
    });
  }
  function pruebaMaestro() {
    var porU = [];
    UNIDADES.forEach(function (u) { porU.push(poolUnidades([u.id])); });
    var sel = [];
    porU.forEach(function (pool) { sel = sel.concat(shuffle(pool).slice(0, 6)); });
    jugarItems(shuffle(sel), { titulo: 'Prueba del Maestro', modo: 'jefe', umbral: 80, volver: juego });
  }

  /* ---------- Motor de preguntas ---------- */
  function jugarItems(items, cfg) {
    var Q = items.map(function (it) { return { it: it, ord: ordenOpts(it) }; });
    var est = { i: 0, ok: 0, combo: 0, mejor: 0, xp: 0, resp: [] };
    function pinta() {
      limpiar(); document.body.classList.add('en-quiz');
      if (est.i >= Q.length) return fin();
      var q = Q[est.i], it = q.it, resp = null, usoPista = false;
      var top = h('div', { class: 'quiz-top' }, [
        h('button', { class: 'btn small ghost', onclick: function () { if (confirm('¿Salir? Perderás el avance de esta ronda.')) cfg.volver(); } }, ['✕']),
        h('div', { class: 'qprog' }, [h('i', { style: 'width:' + (est.i / Q.length * 100) + '%' })]),
        h('div', { class: 'combo' + (est.combo >= 2 ? ' on' : '') }, ['Racha ×' + est.combo])
      ]);
      var card = h('div', { class: 'panel quiz' }, [
        h('p', { class: 'muted small' }, [cfg.titulo + ' · ' + (est.i + 1) + ' de ' + Q.length]),
        h('h2', { class: 'qtext' }, [it.q])
      ]);
      var cont = h('div', { class: 'opts' + (it.opts.length > 3 && Math.max.apply(null, it.opts.map(function (o) { return o.length; })) < 14 ? ' grid' : '') });
      var fb = h('div', { class: 'feedback' });
      var botones = [];
      q.ord.forEach(function (oi) {
        var b = h('button', { class: 'opt', onclick: function () { elegir(oi, b); } }, [it.opts[oi]]);
        botones.push({ oi: oi, b: b }); cont.appendChild(b);
      });
      var pistaBtn = h('button', { class: 'link', onclick: function () { usoPista = true; pistaBtn.replaceWith(h('p', { class: 'hint' }, ['Pista: ' + it.pista])); } }, ['Pedir una pista']);
      function elegir(oi, btn) {
        if (resp !== null) return; resp = oi;
        var ok = oi === it.ok;
        botones.forEach(function (x) { x.b.disabled = true; if (x.oi === it.ok) x.b.classList.add('right'); });
        if (!ok) btn.classList.add('bad');
        P.practica.preguntas++;
        var s = P.items[it.id] || { b: 0, ok: 0, ko: 0 };
        if (ok) {
          est.ok++; est.combo++; est.mejor = Math.max(est.mejor, est.combo); P.practica.aciertos++;
          s.ok++; s.b = Math.min(3, s.b + 1);
          var g = 10 + Math.min(est.combo - 1, 5) * 2 - (usoPista ? 4 : 0); est.xp += g;
          SFX.slash(); setTimeout(function () { est.combo >= 3 ? SFX.combo(est.combo) : SFX.ok(); }, 120);
          FX.fromEl(btn, 26);
          fb.appendChild(h('p', { class: 'fb ok' }, ['✔ ¡Golpe certero! +' + g + ' XP']));
        } else {
          est.combo = 0; s.ko++; s.b = 0; SFX.bad(); FX.shake(card);
          fb.appendChild(h('p', { class: 'fb bad' }, ['✘ Casi. La respuesta correcta está marcada.']));
        }
        P.practica.mejorRacha = Math.max(P.practica.mejorRacha, est.mejor);
        P.items[it.id] = s; est.resp.push(ok);
        fb.appendChild(h('p', { class: 'why' }, [it.why]));
        fb.appendChild(h('button', { class: 'btn', onclick: function () { est.i++; pinta(); } }, [est.i === Q.length - 1 ? 'Ver resultado' : 'Siguiente →']));
        save();
      }
      card.appendChild(cont); card.appendChild(pistaBtn); card.appendChild(fb);
      app.appendChild(top); app.appendChild(card);
    }
    function fin() {
      var pct = Math.round(est.ok / Q.length * 100);
      var r0 = rango(), nivAntes = nivelJugador(P.xp);
      var umbral = cfg.umbral, pasa = umbral ? pct >= umbral : true;
      var stars = pct === 100 ? 3 : pct >= 85 ? 2 : pct >= 70 ? 1 : 0;
      var extra = 0, nuevoFinal = false;
      if (cfg.modo === 'nivel') {
        if (pasa) {
          var prev = P.niv[cfg.kata], primera = !(prev && prev.best >= 70);
          extra = primera ? 40 + stars * 20 : 10;
          if (!prev || pct > prev.best) P.niv[cfg.kata] = { best: pct, stars: Math.max(stars, prev ? prev.stars : 0), n: (prev ? prev.n : 0) + 1 };
          else prev.n++;
        } else { var pv = P.niv[cfg.kata]; if (!pv) P.niv[cfg.kata] = { best: pct, stars: 0, n: 1 }; else { pv.n++; if (pct > pv.best) pv.best = pct; } }
      } else if (cfg.modo === 'jefe') {
        if (pasa) { nuevoFinal = !(P.final && P.final.done); extra = nuevoFinal ? 300 : 20; P.final = { done: true, best: Math.max(pct, P.final ? P.final.best : 0), fecha: new Date().toISOString() }; }
        else P.final = Object.assign({ done: false }, P.final, { best: Math.max(pct, P.final ? P.final.best || 0 : 0) });
      } else if (cfg.modo === 'entrena' || cfg.modo === 'practica') { extra = Math.round(est.ok * 2); }
      ganarXP(est.xp + extra); save();
      var r1 = rango();
      function mostrar() {
        limpiar();
        var card = h('div', { class: 'panel hero-res' }, [
          h('h1', {}, [cfg.modo === 'nivel' || cfg.modo === 'jefe' ? (pasa ? '¡Nivel superado!' : 'Aún no, guerrero') : 'Ronda terminada']),
          h('div', { class: 'big-pct' }, [pct + '%']),
          (cfg.modo === 'nivel' || cfg.modo === 'jefe') ? h('div', { class: 'stars' }, [pasa ? estrellas(cfg.modo === 'jefe' ? 3 : stars) : '☆☆☆']) : null,
          h('p', {}, [est.ok + ' de ' + Q.length + ' correctas · mejor racha ' + est.mejor + ' · +' + (est.xp + extra) + ' XP']),
          (!pasa && umbral) ? h('p', { class: 'muted' }, ['Necesitas ' + umbral + '%. Repasa y vuelve a intentarlo: cada intento te enseña algo.']) : null
        ]);
        var row = h('div', { class: 'row center' });
        row.appendChild(h('button', { class: 'btn ghost', onclick: cfg.volver }, ['Volver']));
        row.appendChild(h('button', { class: 'btn', onclick: function () { if (cfg.modo === 'nivel') nivelJugar(cfg.idx); else if (cfg.modo === 'jefe') pruebaMaestro(); else jugarItems(cfg.otra ? cfg.otra() : items, cfg); } }, ['Otra ronda']));
        if (cfg.modo === 'nivel' && pasa && cfg.idx + 1 < GAME_ORDER.length && nivelAbierto(cfg.idx + 1)) row.appendChild(h('button', { class: 'btn', onclick: function () { nivelIntro(cfg.idx + 1); } }, ['Siguiente nivel →']));
        card.appendChild(row); app.appendChild(card);
        if (pasa) { SFX.levelUp(); FX.burst(window.innerWidth / 2, 200, 80); }
        if (nivelJugador(P.xp) > nivAntes) setTimeout(function () { toast('▲ ¡Subiste al nivel ' + nivelJugador(P.xp) + '!'); }, 400);
      }
      if (nuevoFinal) ceremoniaFinal(mostrar);
      else if (r1.cinta !== r0.cinta) ceremoniaEscudo(r1, mostrar);
      else mostrar();
    }
    pinta();
  }
  function toast(t) { var d = h('div', { class: 'toast' }, [t]); document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2800); }

  function overlay(cont) { var o = h('div', { class: 'overlay' }, [cont]); document.body.appendChild(o); return o; }
  function ceremoniaEscudo(r, despues) {
    SFX.gong(); setTimeout(SFX.levelUp, 700); FX.flash(); FX.petals(80);
    var o = overlay(h('div', { class: 'cere' }, [
      h('div', { class: 'cere-emb', html: EMBLEMA(true) }), h('h1', {}, ['¡Nuevo escudo!']),
      h('div', { class: 'cere-av', html: avatarHTML() }),
      h('div', { class: 'belt-chip big', style: 'background:' + r.color + ';color:' + (['#111111', '#7a4a21', '#2f6fd0'].indexOf(r.color) >= 0 ? '#fff' : '#111') }, ['Escudo ' + r.cinta.toLowerCase()]),
      h('h2', {}, [r.nombre]),
      h('button', { class: 'btn', onclick: function () { o.remove(); despues(); } }, ['Continuar'])
    ]));
  }
  function ceremoniaFinal(despues) {
    SFX.gong(); setTimeout(SFX.fanfare, 600); FX.flash(); FX.petals(160);
    var nombre = Store.perfil().nombre;
    var o = overlay(h('div', { class: 'cere final' }, [
      h('div', { class: 'cere-emb', html: EMBLEMA(true) }), h('h1', {}, ['GUERRERO DEL PENSAMIENTO']),
      h('div', { class: 'cere-av', html: avatarHTML({ aura: true }) }),
      h('p', { class: 'lead' }, [nombre + ' ha recorrido el camino de la pregunta, el mapa del ser humano y la vida buena.']),
      h('p', { class: 'muted' }, ['«Solo el que se asombra, pregunta; y solo el que pregunta, busca la verdad».']),
      h('div', { class: 'row center' }, [
        h('button', { class: 'btn ghost', onclick: function () { window.print(); } }, ['Imprimir diploma']),
        h('button', { class: 'btn', onclick: function () { o.remove(); despues(); } }, ['Continuar'])
      ])
    ]));
  }

  /* ---------- Avatar ---------- */
  function irAvatar(primeraVez) {
    limpiar();
    app.appendChild(barra('Mi avatar', primeraVez ? inicio : inicio));
    var prev = h('div', { class: 'av-prev' });
    function repinta() { prev.innerHTML = avatarHTML(); }
    repinta();
    var panel = h('div', { class: 'panel av-edit' });
    function fila(titulo, nodos) { panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, [titulo]), h('div', { class: 'swatches' }, nodos)])); }
    function sw(color, activo, fn, title) { var b = h('button', { class: 'sw' + (activo ? ' on' : ''), style: 'background:' + color, title: title || '', onclick: function () { fn(); SFX.click(); irAvatar(primeraVez); } }); return b; }
    fila('Piel', AVATAR.PIEL.map(function (c, i) { return sw(c, P.avatar.piel === i, function () { P.avatar.piel = i; save(); }); }));
    fila('Túnica', AVATAR.TUNICA.map(function (k, i) { return sw(k.c, P.avatar.tunica === i, function () { P.avatar.tunica = i; save(); }, k.n); }));
    fila('Cabello', AVATAR.PELO.map(function (k, i) { return sw(k.c, P.avatar.pelo === i, function () { P.avatar.pelo = i; save(); }, k.n); }));
    panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, ['Peinado']), h('div', { class: 'chips' }, [['Corto', false], ['Largo', true]].map(function (q) { return h('button', { class: 'chip' + (!!P.avatar.largo === q[1] ? ' on' : ''), onclick: function () { P.avatar.largo = q[1]; save(); SFX.click(); irAvatar(primeraVez); } }, [q[0]]); }))]));
    var accs = AVATAR.ACCS.map(function (a) {
      var lib = accDesbloqueado(a);
      return h('button', { class: 'chip' + (P.avatar.acc === a.id ? ' on' : ''), disabled: lib ? false : 'disabled', onclick: function () { P.avatar.acc = a.id; save(); SFX.click(); irAvatar(primeraVez); } }, ['' + a.n + (lib ? '' : ' (' + a.xp + ' XP)')]);
    });
    panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, ['Accesorio']), h('div', { class: 'chips' }, accs)]));
    var espLib = nivelesSuperados(P) >= 17;
    panel.appendChild(h('div', { class: 'av-row' }, [h('span', { class: 'av-lab' }, ['Espada']), h('div', { class: 'chips' }, [
      h('button', { class: 'chip' + (P.avatar.espada ? ' on' : ''), disabled: espLib ? false : 'disabled', onclick: function () { P.avatar.espada = !P.avatar.espada; save(); irAvatar(primeraVez); } }, ['' + (P.avatar.espada ? 'Guardar espada' : 'Llevar espada') + (espLib ? '' : ' (supera 17 niveles)')])
    ])]));
    panel.appendChild(h('p', { class: 'muted small' }, ['Tu armadura crece con cada escudo: coraza con el amarillo, hombreras con el naranja, bordes de oro con el verde y capa con el azul. El aura dorada es solo para los Guerreros del Pensamiento.']));
    panel.appendChild(h('button', { class: 'btn', onclick: inicio }, [primeraVez ? 'Entrar' : 'Listo']));
    app.appendChild(h('div', { class: 'av-layout' }, [prev, panel]));
  }

  /* ---------- Taller con nota ---------- */
  function tallerMenu() {
    limpiar();
    app.appendChild(barra('Taller con nota', inicio));
    var panel = h('div', { class: 'panel' }, [
      h('h2', {}, ['Talleres con nota']),
      h('p', { class: 'muted' }, ['Se hacen en la sala de computación. Tu profesor te dará el código del taller. Cada taller se rinde una sola vez y suma a tu bitácora.'])
    ]);
    Object.keys(TALLERES).forEach(function (id) {
      var t = TALLERES[id], ts = P.talleres[id];
      var caja = h('div', { class: 'taller-card' }, [h('h3', {}, [t.titulo])]);
      if (ts && ts.fin) {
        caja.appendChild(h('p', { class: 'muted' }, ['✔ Entregado. Tu profesor corregirá tus respuestas escritas.']));
        caja.appendChild(h('button', { class: 'btn ghost small', onclick: function () { tallerResumen(id); } }, ['Ver resumen']));
      } else {
        var cod = h('input', { type: 'text', placeholder: 'Código del taller', autocomplete: 'off' });
        var err = h('p', { class: 'error' });
        if (ts) caja.appendChild(h('p', { class: 'muted' }, ['Tienes un taller en curso.']));
        caja.appendChild(h('div', { class: 'row' }, [cod, h('button', { class: 'btn', onclick: function () {
          if (!ts && cod.value.trim().toUpperCase() !== String(CONFIG.CODIGOS_TALLER[id]).toUpperCase()) { err.textContent = 'Código incorrecto.'; return; }
          tallerIniciar(id);
        } }, [ts ? 'Continuar' : 'Comenzar'])]));
        caja.appendChild(err);
      }
      panel.appendChild(caja);
    });
    app.appendChild(panel);
  }
  function tallerIniciar(id) {
    var t = TALLERES[id];
    if (!P.talleres[id]) {
      var ts = { ini: new Date().toISOString(), cur: 0, fin: null, katas: {} };
      t.katas.forEach(function (kid) {
        var perm = {};
        KATAS[kid].items.forEach(function (it, i) { if (it.t === 'opt') perm[i] = ordenOpts(it); });
        ts.katas[kid] = { ans: {}, hint: {}, open: {}, ok1: {}, ok2: {}, attempt: 1, done: false, perm: perm };
      });
      P.talleres[id] = ts; save();
    }
    tallerRender(id);
  }
  function itemPts(ks, i) {
    if (ks.ok1[i]) return Math.max(0, 1 - (ks.hint[i] ? 0.25 : 0));
    if (ks.ok2[i]) return Math.max(0, 0.5 - (ks.hint[i] ? 0.25 : 0));
    return 0;
  }
  function kataAuto(kid, ks) {
    var s = 0, m = 0;
    KATAS[kid].items.forEach(function (it, i) { if (it.t === 'opt') { m++; if (ks) s += itemPts(ks, i); } });
    return { pts: s, max: m };
  }
  function tallerRender(id) {
    limpiar();
    var t = TALLERES[id], ts = P.talleres[id];
    if (ts.cur >= t.katas.length) return tallerFin(id);
    app.appendChild(barra(t.titulo, tallerMenu));
    var dots = h('div', { class: 'dots' }, t.katas.map(function (kid, i) { return h('span', { class: 'dot' + (ts.katas[kid].done ? ' done' : '') + (i === ts.cur ? ' cur' : '') }, [String(i + 1)]); }));
    app.appendChild(dots);
    var kid = t.katas[ts.cur], k = KATAS[kid], ks = ts.katas[kid];
    var card = h('div', { class: 'panel' }, [h('h2', {}, [k.titulo]), h('div', { class: 'intro', html: k.intro })]);
    var checked = ks.attempt === 2 || ks.done, err = h('p', { class: 'error' });
    k.items.forEach(function (it, i) {
      var box = h('div', { class: 'item' }, [h('p', { class: 'q' }, [(i + 1) + '. ' + it.q])]);
      if (it.t === 'opt') {
        var good = ks.ok1[i] || ks.ok2[i], wrong = checked && !good && !ks.done, locked = ks.done || (ks.attempt === 2 && ks.ok1[i]);
        var cont = h('div', { class: 'opts' });
        ks.perm[i].forEach(function (oi) {
          var sel = ks.ans[i] === oi, cls = 'opt' + (sel ? ' sel' : '');
          if (ks.done && oi === it.ok) cls += ' right';
          if (ks.done && sel && oi !== it.ok) cls += ' bad';
          cont.appendChild(h('button', { class: cls, disabled: locked ? 'disabled' : false, onclick: function () { ks.ans[i] = oi; SFX.click(); save(); tallerRender(id); } }, [it.opts[oi]]));
        });
        box.appendChild(cont);
        if (ks.done) box.appendChild(h('p', { class: 'why' }, [(good ? '✔ ' : '✘ ') + it.why + ' (' + fmt(itemPts(ks, i)) + ' pt)']));
        else if (wrong) { box.classList.add('revisar'); box.appendChild(h('p', { class: 'why warn' }, ['Esta no es correcta. Tienes un segundo intento (vale la mitad).'])); }
        if (!ks.done && !locked) {
          if (ks.hint[i]) box.appendChild(h('p', { class: 'hint' }, ['Pista: ' + it.pista + ' (−0,25)']));
          else box.appendChild(h('button', { class: 'link', onclick: function () { ks.hint[i] = true; save(); tallerRender(id); } }, ['Pedir una pista (−0,25 pt)']));
        }
      } else {
        var ta = h('textarea', { rows: 5, placeholder: 'Escribe aquí tu respuesta…', disabled: ks.done ? 'disabled' : false });
        ta.value = ks.open[i] || '';
        ta.addEventListener('input', function () { ks.open[i] = ta.value; save(); });
        box.appendChild(ta);
        box.appendChild(h('p', { class: 'muted small' }, ['La corrige tu profesor (0 a 2 puntos). Revisará: ' + it.criterios.join('; ') + '.']));
      }
      card.appendChild(box);
    });
    card.appendChild(err);
    if (ks.done) {
      var r = kataAuto(kid, ks);
      card.appendChild(h('p', { class: 'score' }, ['Desafío completado: ' + fmt(r.pts) + ' de ' + r.max + ' puntos automáticos.']));
      card.appendChild(h('div', { class: 'row' }, [h('button', { class: 'btn', onclick: function () { ts.cur++; save(); tallerRender(id); } }, [ts.cur === t.katas.length - 1 ? 'Entregar taller' : 'Siguiente desafío →'])]));
    } else {
      card.appendChild(h('div', { class: 'row' }, [h('button', { class: 'btn', onclick: function () { tallerComprobar(id, kid, k, ks, err); } }, [ks.attempt === 1 ? 'Comprobar desafío' : 'Comprobar correcciones'])]));
    }
    app.appendChild(card);
  }
  function tallerComprobar(id, kid, k, ks, err) {
    var falta = false;
    k.items.forEach(function (it, i) {
      if (it.t === 'opt') { if ((ks.attempt === 1 || !ks.ok1[i]) && ks.ans[i] == null) falta = true; }
      else if ((ks.open[i] || '').trim().length < 30) falta = true;
    });
    if (falta) { err.textContent = 'Responde todas las preguntas (las escritas, con al menos una frase completa).'; return; }
    k.items.forEach(function (it, i) {
      if (it.t !== 'opt') return;
      if (ks.attempt === 1) ks.ok1[i] = ks.ans[i] === it.ok; else if (!ks.ok1[i]) ks.ok2[i] = ks.ans[i] === it.ok;
    });
    var hayError = k.items.some(function (it, i) { return it.t === 'opt' && !ks.ok1[i] && !ks.ok2[i]; });
    if (ks.attempt === 1 && hayError) { ks.attempt = 2; k.items.forEach(function (it, i) { if (it.t === 'opt' && !ks.ok1[i]) delete ks.ans[i]; }); SFX.bad(); }
    else { ks.done = true; SFX.ok(); }
    save(); tallerRender(id);
  }
  function tallerAutoTotal(id) {
    var t = TALLERES[id], ts = P.talleres[id], s = 0, m = 0;
    t.katas.forEach(function (kid) { var r = kataAuto(kid, ts.katas[kid]); s += r.pts; m += r.max; });
    return { pts: s, max: m };
  }
  function tallerFin(id) {
    var ts = P.talleres[id];
    if (!ts.fin) { ts.fin = new Date().toISOString(); ganarXP(60); save(); SFX.levelUp(); }
    tallerResumen(id);
  }
  function tallerResumen(id) {
    limpiar();
    var t = TALLERES[id], a = tallerAutoTotal(id), mx = maximosTaller(t);
    app.appendChild(barra(t.titulo, tallerMenu));
    var card = h('div', { class: 'panel hero-res' }, [
      h('h1', {}, ['¡Taller entregado!']),
      h('p', { class: 'lead' }, [fmt(a.pts) + ' de ' + mx.auto + ' puntos en las preguntas automáticas (' + Math.round(a.pts / mx.auto * 100) + '%).']),
      h('p', { class: 'muted' }, ['Tu profesor aún debe corregir tus respuestas escritas (hasta ' + mx.open + ' puntos más) y te entregará tu nota.'])
    ]);
    var tabla = h('table', { class: 'tabla' }, [h('tr', {}, [h('th', {}, ['Desafío']), h('th', {}, ['Puntos'])])]);
    t.katas.forEach(function (kid) { var r = kataAuto(kid, P.talleres[id].katas[kid]); tabla.appendChild(h('tr', {}, [h('td', {}, [KATAS[kid].titulo]), h('td', {}, [fmt(r.pts) + ' / ' + r.max])])); });
    card.appendChild(tabla);
    card.appendChild(h('p', {}, ['Ahora entrega tu reporte: ' + (G.disponible() && Store.id().indexOf('g_') === 0 ? 'envíalo a tu profesor desde "Mi reporte".' : 'descárgalo y súbelo a Classroom, como te indique tu profesor.')]));
    card.appendChild(h('div', { class: 'row center' }, [h('button', { class: 'btn', onclick: reporte }, ['Ir a mi reporte']), h('button', { class: 'btn ghost', onclick: inicio }, ['Inicio'])]));
    app.appendChild(card);
  }

  /* ---------- Reporte ---------- */
  function construirReporte() {
    var perf = Store.perfil(), r = rango();
    var out = {
      app: 'samurais8', v: 2, tipo: 'reporte',
      usuario: { nombre: perf.nombre, curso: perf.curso || '', email: perf.email || '' },
      cursoInfo: perf.cursoInfo ? { id: perf.cursoInfo.i, nombre: perf.cursoInfo.c, profesor: perf.cursoInfo.t } : null,
      actualizado: new Date().toISOString(),
      progreso: { xp: P.xp, rango: r.nombre, cinta: r.cinta, niveles: nivelesSuperados(P), nivelesTotal: GAME_ORDER.length, final: !!(P.final && P.final.done), practica: P.practica, niv: P.niv },
      talleres: {}
    };
    Object.keys(P.talleres).forEach(function (id) {
      var t = TALLERES[id], ts = P.talleres[id];
      var obj = { titulo: t.titulo, inicio: ts.ini, fin: ts.fin, katas: [] };
      t.katas.forEach(function (kid) {
        var ks = ts.katas[kid], k = KATAS[kid], r = kataAuto(kid, ks);
        var o = { id: kid, titulo: k.titulo, auto: r.pts, autoMax: r.max, items: [], abiertas: [] };
        k.items.forEach(function (it, i) {
          if (it.t === 'opt') o.items.push({ q: it.q, resp: it.opts[ks.ans[i]] != null ? it.opts[ks.ans[i]] : '', ok1: !!ks.ok1[i], ok2: !!ks.ok2[i], pista: !!ks.hint[i], pts: itemPts(ks, i) });
          else o.abiertas.push({ n: i, q: it.q, criterios: it.criterios, texto: ks.open[i] || '' });
        });
        obj.katas.push(o);
      });
      out.talleres[id] = obj;
    });
    return out;
  }
  function reporte() {
    limpiar();
    app.appendChild(barra('Mi reporte', inicio));
    var rep = construirReporte(), logueado = G.disponible() && Store.id().indexOf('g_') === 0;
    var msg = h('p', { class: 'muted' });
    var panel = h('div', { class: 'panel' }, [
      h('h2', {}, ['Mi reporte para el profesor']),
      h('p', {}, ['Incluye tu avance en el Juego y, si ya los rendiste, tus talleres con nota. Lo que practicas en casa nunca baja tu nota.']),
      h('ul', {}, [
        h('li', {}, [rep.progreso.niveles + ' de ' + rep.progreso.nivelesTotal + ' niveles superados · escudo ' + rep.progreso.cinta.toLowerCase()]),
        h('li', {}, [Object.keys(rep.talleres).filter(function (k) { return rep.talleres[k].fin; }).length + ' talleres entregados'])
      ])
    ]);
    panel.appendChild(h('div', { class: 'row' }, [
      h('button', { class: 'btn', onclick: function () {
        var blob = new Blob([JSON.stringify(rep, null, 1)], { type: 'application/json' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'guerreros-reporte-' + slug(rep.usuario.nombre) + '.json';
        document.body.appendChild(a); a.click(); a.remove();
      } }, ['⬇ Descargar mi reporte']),
      logueado ? h('button', { class: 'btn', onclick: function () {
        msg.textContent = 'Enviando…';
        var dest = rep.cursoInfo ? rep.cursoInfo.profesor : CONFIG.CORREO_PROFESOR;
        if (!dest) { msg.textContent = 'Primero ingresa el código de tu curso (más abajo).'; return; }
        G.enviarReporte(rep, P.reporteId, dest, P.compartido).then(function (r) { P.reporteId = r.id; if (r.correo) { P.compartido = (P.compartido || []).concat([r.correo]); } save(); msg.textContent = '✔ Enviado a tu profesor.'; }).catch(function (e) { msg.textContent = 'No se pudo enviar: ' + e.message; });
      } }, ['Enviar a mi profesor']) : null
    ]));
    var perfC = Store.perfil();
    var cc = campoCurso();
    var errC = h('p', { class: 'error' });
    panel.appendChild(h('h3', {}, ['Mi curso: ' + (perfC.curso || 'sin curso')]));
    panel.appendChild(cc.el);
    panel.appendChild(h('button', { class: 'btn ghost small', onclick: function () {
      var v = cc.valor(); if (v.error) { errC.textContent = v.error; return; }
      Store.actualizarPerfil(Store.id(), { curso: v.curso, cursoInfo: v.info }); reporte();
    } }, ['Guardar mi curso']));
    panel.appendChild(errC);
    if (!logueado) panel.appendChild(h('p', { class: 'muted small' }, ['Cuando se active la cuenta Google del colegio podrás enviarlo con un botón. Mientras tanto, descarga el archivo y entrégalo en Classroom.']));
    panel.appendChild(msg); app.appendChild(panel);
  }

  entrada();
})();
