/* Panel del profesor: crea cursos (con lista de alumnos), carga los reportes, asigna cada alumno a su curso
   por correo, corrige las respuestas escritas y calcula la nota.
   Cursos y correcciones se guardan solo en este navegador (se pueden exportar/importar). Nada se sube. */
(function () {
  var app = document.getElementById('app');
  var KC = 'samurais8_prof_corr', KE = 'samurais8_prof_exig', KCU = 'samurais8_prof_cursos', KM = 'samurais8_prof_yo';
  var reportes = {};
  var corr = rd(KC) || {};
  var cursos = rd(KCU) || [];                       // [{id, nombre, alumnos:[{nombre, email}]}]
  var yo = rd(KM) || { correo: '', nombre: '' };
  var exig = +(rd(KE) || CONFIG.EXIGENCIA || 60);
  var tab = 'cursos', tallerSel = 'n1', alumnoSel = null, filtro = '*', estado = '';

  function rd(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function wr(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') e.className = attrs[k]; else if (k === 'html') e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function nf(n) { return n.toFixed(1).replace('.', ','); }
  function clave(r) { return (r.usuario.email || r.usuario.nombre).toLowerCase(); }
  function agregar(r) {
    if (!r || r.app !== 'samurais8' || r.tipo !== 'reporte') return false;
    var k = clave(r);
    if (!reportes[k] || (reportes[k].actualizado || '') <= (r.actualizado || '')) reportes[k] = r;
    return true;
  }
  function cargarArchivos(files) {
    var pend = files.length, bien = 0;
    Array.prototype.forEach.call(files, function (f) {
      var rdr = new FileReader();
      rdr.onload = function () { try { if (agregar(JSON.parse(rdr.result))) bien++; } catch (e) {} if (--pend === 0) { estado = bien + ' reporte(s) cargado(s).'; pinta(); } };
      rdr.readAsText(f);
    });
  }

  /* ---- cursos y asignación automática ---- */
  function parseLista(txt) {
    var out = [], vistos = {};
    (txt || '').split(/\r?\n/).forEach(function (ln) {
      var m = /[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/.exec(ln);
      if (!m) return;
      var email = m[0].toLowerCase(); if (vistos[email]) return; vistos[email] = 1;
      var nombre = ln.replace(m[0], '').replace(/[,;\t<>"]+/g, ' ').replace(/\s+/g, ' ').trim();
      out.push({ nombre: nombre || email.split('@')[0], email: email });
    });
    return out;
  }
  function guardarCursos() { wr(KCU, cursos); }
  /* Devuelve {curso, nombre, enLista} para un reporte. */
  function asignar(r) {
    var em = (r.usuario.email || '').toLowerCase();
    if (em) for (var i = 0; i < cursos.length; i++) {
      var a = cursos[i].alumnos.filter(function (x) { return x.email === em; })[0];
      if (a) return { curso: cursos[i], nombre: a.nombre, enLista: true };
    }
    if (r.cursoInfo) { var c = cursos.filter(function (x) { return x.id === r.cursoInfo.id; })[0]; if (c) return { curso: c, nombre: r.usuario.nombre, enLista: false }; }
    return { curso: null, nombre: r.usuario.nombre, enLista: false };
  }
  function lista() {
    return Object.keys(reportes).map(function (k) { var r = reportes[k]; r._as = asignar(r); return r; })
      .filter(function (r) { return filtro === '*' || (filtro === '-' ? !r._as.curso : r._as.curso && r._as.curso.id === filtro); })
      .sort(function (a, b) { return a._as.nombre.localeCompare(b._as.nombre, 'es'); });
  }
  function nombreCurso(r) { return r._as.curso ? r._as.curso.nombre : (r.usuario.curso || 'Sin asignar'); }

  /* ---- puntaje ---- */
  function ck(r, tid, kid, n) { return clave(r) + '|' + tid + '|' + kid + '|' + n; }
  function puntosTaller(r, tid) {
    var t = r.talleres[tid]; if (!t || !t.fin) return null;
    var auto = 0, autoMax = 0, ab = 0, abMax = 0, sinCorregir = 0;
    t.katas.forEach(function (k) {
      auto += k.auto; autoMax += k.autoMax;
      k.abiertas.forEach(function (a) { abMax += PTS_ABIERTA; var c = corr[ck(r, tid, k.id, a.n)]; if (c && c.pts != null) ab += c.pts; else sinCorregir++; });
    });
    var pct = (auto + ab) / (autoMax + abMax) * 100;
    return { auto: auto, autoMax: autoMax, ab: ab, abMax: abMax, sinCorregir: sinCorregir, pct: pct, nota: notaDesdePct(pct, exig) };
  }

  /* ---- pantalla ---- */
  function pinta() {
    app.innerHTML = '';
    app.appendChild(h('div', { class: 'hero-title' }, [h('p', { class: 'kanji' }, ['師範']), h('h1', {}, ['Panel del profesor']), h('p', { class: 'lema' }, ['Samurais del Pensamiento · 7° y 8°'])]));
    app.appendChild(h('div', { class: 'panel' }, [
      h('p', {}, ['Carga los reportes que entregan tus alumnos (', h('code', {}, ['samurais-reporte-….json']), ') o léelos desde Drive.']),
      h('div', { class: 'row' }, [
        (function () { var i = h('input', { type: 'file', accept: '.json', multiple: 'multiple' }); i.addEventListener('change', function () { cargarArchivos(i.files); }); return i; })(),
        G.disponibleProfesor() ? h('button', { class: 'btn', onclick: desdeDrive }, ['Cargar desde Google Drive']) : h('span', { class: 'muted small' }, ['Drive: pendiente de activar']),
        h('a', { class: 'btn ghost small', href: 'index.html' }, ['← Ir al dojo'])
      ]),
      h('p', { class: 'muted' }, [estado || (Object.keys(reportes).length + ' reporte(s) cargado(s).')])
    ]));
    var tabs = h('div', { class: 'tabs' }, [['cursos', 'Mis cursos'], ['resumen', 'Resumen'], ['corregir', 'Corregir talleres'], ['notas', 'Notas']].map(function (t) {
      return h('button', { class: 'chip' + (tab === t[0] ? ' on' : ''), onclick: function () { tab = t[0]; pinta(); } }, [t[1]]);
    }));
    app.appendChild(tabs);
    if (tab === 'cursos') return pestanaCursos();
    var selF = h('select', {}, [h('option', { value: '*' }, ['Todos los cursos'])].concat(cursos.map(function (c) { return h('option', { value: c.id }, [c.nombre]); })).concat([h('option', { value: '-' }, ['Sin curso asignado'])]));
    selF.value = filtro; selF.addEventListener('change', function () { filtro = selF.value; alumnoSel = null; pinta(); });
    app.appendChild(h('label', {}, ['Curso: ', selF]));
    if (!Object.keys(reportes).length) { app.appendChild(h('div', { class: 'panel' }, [h('p', { class: 'muted' }, ['Aún no hay reportes cargados.'])])); return; }
    if (tab === 'resumen') resumen(); else if (tab === 'corregir') corregir(); else notas();
  }

  function desdeDrive() {
    estado = 'Conectando con Google…'; pinta();
    G.loginProfesor().then(function () { return G.reportesCompartidos(); }).then(function (arr) {
      var n = 0; arr.forEach(function (r) { if (agregar(r)) n++; }); estado = n + ' reporte(s) desde Drive.'; pinta();
    }).catch(function (e) { estado = 'Error: ' + e.message; pinta(); });
  }

  function pestanaCursos() {
    var base = location.href.split('profesor.html')[0].split('?')[0];
    var yoBox = h('div', { class: 'panel' }, [h('h2', {}, ['Mis datos']),
      h('p', { class: 'muted small' }, ['Se usan para generar el código de tus cursos: así cada reporte llega a tu Drive.'])]);
    var nom = h('input', { type: 'text', placeholder: 'Tu nombre (como lo verán los alumnos)' }); nom.value = yo.nombre || '';
    var mail = h('input', { type: 'text', placeholder: 'Tu correo (el de tu cuenta Google del colegio)' }); mail.value = yo.correo || '';
    yoBox.appendChild(h('label', {}, ['Nombre ', nom])); yoBox.appendChild(h('label', {}, ['Correo ', mail]));
    yoBox.appendChild(h('button', { class: 'btn small', onclick: function () { yo = { nombre: nom.value.trim(), correo: mail.value.trim().toLowerCase() }; wr(KM, yo); pinta(); } }, ['Guardar']));
    app.appendChild(yoBox);

    var nuevo = h('div', { class: 'panel' }, [h('h2', {}, ['Crear un curso'])]);
    var nc = h('input', { type: 'text', placeholder: 'Nombre del curso, por ejemplo 8°A Filosofía' });
    var ta = h('textarea', { rows: 8, placeholder: 'Pega la lista del curso: un alumno por línea, con su correo.\nEjemplo:\nAna Pérez, ana.perez@alumno.csb.cl\nLuis Soto  luis.soto@manquehue.org' });
    var err = h('p', { class: 'error' });
    nuevo.appendChild(h('label', {}, ['Curso ', nc])); nuevo.appendChild(h('label', {}, ['Lista de alumnos (nombre y correo) ', ta])); nuevo.appendChild(err);
    nuevo.appendChild(h('button', { class: 'btn', onclick: function () {
      if (!/@/.test(yo.correo || '')) { err.textContent = 'Primero guarda tu correo en «Mis datos».'; return; }
      if (nc.value.trim().length < 2) { err.textContent = 'Escribe el nombre del curso.'; return; }
      cursos.push({ id: CURSOS.nuevoId(), nombre: nc.value.trim(), alumnos: parseLista(ta.value) }); guardarCursos(); pinta();
    } }, ['Crear curso']));
    app.appendChild(nuevo);

    cursos.forEach(function (c, idx) {
      var codigo = CURSOS.codificar({ i: c.id, c: c.nombre, t: yo.correo, n: yo.nombre });
      var enlace = base + '?curso=' + codigo;
      var caja = h('div', { class: 'panel' }, [h('h2', {}, [c.nombre]), h('p', { class: 'muted' }, [c.alumnos.length + ' alumnos en la lista'])]);
      if (!/@/.test(yo.correo || '')) caja.appendChild(h('p', { class: 'aviso' }, ['Guarda tu correo en «Mis datos» para generar el código.']));
      else {
        caja.appendChild(h('p', {}, ['Enlace para tus alumnos (ya trae el curso y tu correo):']));
        var inp = h('input', { type: 'text', readonly: 'readonly' }); inp.value = enlace; inp.addEventListener('focus', function () { inp.select(); });
        caja.appendChild(inp);
        caja.appendChild(h('div', { class: 'row' }, [h('button', { class: 'btn small', onclick: function () { inp.select(); try { navigator.clipboard.writeText(enlace); } catch (e) { document.execCommand('copy'); } } }, ['Copiar enlace']),
          h('span', { class: 'muted small' }, ['Código: ' + codigo.slice(0, 18) + '…'])]));
      }
      var lt = h('textarea', { rows: 6 }); lt.value = c.alumnos.map(function (a) { return a.nombre + ', ' + a.email; }).join('\n');
      caja.appendChild(h('details', {}, [h('summary', {}, ['Ver o editar la lista']), lt, h('button', { class: 'btn small', onclick: function () { c.alumnos = parseLista(lt.value); guardarCursos(); pinta(); } }, ['Guardar lista'])]));
      caja.appendChild(h('button', { class: 'btn ghost small', onclick: function () { if (confirm('¿Borrar el curso ' + c.nombre + '? (los reportes no se borran)')) { cursos.splice(idx, 1); guardarCursos(); pinta(); } } }, ['Borrar curso']));
      app.appendChild(caja);
    });

    var resp = h('div', { class: 'panel' }, [h('h3', {}, ['Respaldo de mis cursos']),
      h('p', { class: 'muted small' }, ['Tus cursos y notas viven solo en este navegador. Descarga un respaldo para no perderlos o abrirlos en otro computador. Contiene correos de alumnos: no lo subas a un repositorio público.'])]);
    resp.appendChild(h('div', { class: 'row' }, [
      h('button', { class: 'btn ghost small', onclick: function () {
        var blob = new Blob([JSON.stringify({ yo: yo, cursos: cursos, corr: corr }, null, 1)], { type: 'application/json' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'samurais-respaldo-cursos.json'; document.body.appendChild(a); a.click(); a.remove();
      } }, ['⬇ Descargar respaldo']),
      (function () { var i = h('input', { type: 'file', accept: '.json' }); i.addEventListener('change', function () {
        var rdr = new FileReader(); rdr.onload = function () { try { var o = JSON.parse(rdr.result); if (o.cursos) { cursos = o.cursos; yo = o.yo || yo; corr = o.corr || corr; guardarCursos(); wr(KM, yo); wr(KC, corr); estado = 'Respaldo restaurado.'; pinta(); } } catch (e) { estado = 'Archivo no válido.'; pinta(); } };
        rdr.readAsText(i.files[0]); }); return i; })()
    ]));
    app.appendChild(resp);
  }

  function resumen() {
    var panel = h('div', { class: 'panel' }, [h('h2', {}, ['Avance en el Juego'])]);
    var t = h('table', { class: 't' }, [h('tr', {}, ['Alumno', 'Curso', 'Cinturón', 'Niveles', 'XP', 'Maestro', 'Taller 1', 'Taller 2', 'Actualizado'].map(function (x) { return h('th', {}, [x]); }))]);
    var rs = lista();
    rs.forEach(function (r) {
      var p = r.progreso, t1 = puntosTaller(r, 'n1'), t2 = puntosTaller(r, 'n2');
      function tc(x) { return x ? Math.round(x.pct) + '%' + (x.sinCorregir ? ' *' : '') : '—'; }
      t.appendChild(h('tr', {}, [r._as.nombre + (r._as.curso && !r._as.enLista ? ' (no está en la lista)' : ''), nombreCurso(r), p.cinta, p.niveles + '/' + p.nivelesTotal, String(p.xp), p.final ? '✔' : '', tc(t1), tc(t2), (r.actualizado || '').slice(0, 10)].map(function (x) { return h('td', {}, [x]); })));
    });
    panel.appendChild(t);
    var sin = [];
    if (filtro !== '*' && filtro !== '-') {
      var c = cursos.filter(function (x) { return x.id === filtro; })[0];
      if (c) { var con = {}; rs.forEach(function (r) { con[(r.usuario.email || '').toLowerCase()] = 1; }); sin = c.alumnos.filter(function (a) { return !con[a.email]; }); }
    }
    if (sin.length) panel.appendChild(h('p', { class: 'muted' }, ['Sin reporte todavía (' + sin.length + '): ' + sin.map(function (a) { return a.nombre; }).join(', ')]));
    panel.appendChild(h('p', { class: 'muted small' }, ['* faltan respuestas escritas por corregir. El avance del Juego es práctica: no entra a la nota salvo que tú lo decidas.']));
    app.appendChild(panel);
  }

  function corregir() {
    var panel = h('div', { class: 'panel' }, [h('h2', {}, ['Corregir respuestas escritas'])]);
    var selT = h('select', {}, Object.keys(TALLERES).map(function (id) { return h('option', { value: id, selected: id === tallerSel ? 'selected' : false }, [TALLERES[id].titulo]); }));
    selT.addEventListener('change', function () { tallerSel = selT.value; alumnoSel = null; pinta(); });
    var ents = lista().filter(function (r) { return r.talleres[tallerSel] && r.talleres[tallerSel].fin; });
    var selA = h('select', {}, [h('option', { value: '' }, ['— elige un alumno —'])].concat(ents.map(function (r) {
      var p = puntosTaller(r, tallerSel);
      return h('option', { value: clave(r), selected: alumnoSel === clave(r) ? 'selected' : false }, [r._as.nombre + ' (' + nombreCurso(r) + ')' + (p.sinCorregir ? ' · faltan ' + p.sinCorregir : ' ✔')]);
    })));
    selA.addEventListener('change', function () { alumnoSel = selA.value; pinta(); });
    panel.appendChild(h('div', { class: 'row' }, [selT, selA]));
    var r = alumnoSel ? reportes[alumnoSel] : null;
    if (r) {
      var t = r.talleres[tallerSel];
      t.katas.forEach(function (k) {
        k.abiertas.forEach(function (a) {
          var key = ck(r, tallerSel, k.id, a.n), c = corr[key] || {};
          var caja = h('div', { class: 'resp-box' }, [h('h3', {}, [k.titulo]), h('p', {}, [a.q]), h('div', { class: 'resp' }, [a.texto || '(sin respuesta)'])]);
          a.criterios.forEach(function (x) { caja.appendChild(h('p', { class: 'crit' }, ['• ' + x])); });
          var sel = h('select', {}, [['', '— sin corregir —'], ['0', '0 · no logrado'], ['1', '1 · logro parcial'], ['2', '2 · logrado']].map(function (o) { return h('option', { value: o[0], selected: String(c.pts) === o[0] && c.pts != null ? 'selected' : false }, [o[1]]); }));
          var com = h('input', { type: 'text', placeholder: 'Comentario (opcional)' }); com.value = c.com || '';
          function guardar() { if (sel.value === '') delete corr[key]; else corr[key] = { pts: +sel.value, com: com.value }; wr(KC, corr); }
          sel.addEventListener('change', function () { guardar(); pinta(); });
          com.addEventListener('change', guardar);
          caja.appendChild(h('div', { class: 'row' }, [sel, com]));
          panel.appendChild(caja);
        });
      });
      var p = puntosTaller(r, tallerSel);
      panel.appendChild(h('p', { class: 'score' }, ['Total: ' + fmt(p.auto + p.ab) + ' de ' + (p.autoMax + p.abMax) + ' → ' + Math.round(p.pct) + '% → nota ' + nf(p.nota) + (p.sinCorregir ? ' (provisoria: faltan ' + p.sinCorregir + ')' : '')]));
    } else panel.appendChild(h('p', { class: 'muted' }, [ents.length ? 'Elige un alumno para ver sus respuestas.' : 'Nadie ha entregado este taller todavía.']));
    app.appendChild(panel);
  }

  function notas() {
    var panel = h('div', { class: 'panel' }, [h('h2', {}, ['Notas de los talleres'])]);
    var ex = h('input', { type: 'text', value: String(exig), style: 'width:80px;display:inline-block' });
    ex.addEventListener('change', function () { var v = +ex.value; if (v >= 30 && v <= 90) { exig = v; wr(KE, v); } pinta(); });
    panel.appendChild(h('label', {}, ['Exigencia (%): ', ex]));
    var cols = ['Alumno', 'Curso'];
    Object.keys(TALLERES).forEach(function (id) { cols.push(TALLERES[id].titulo.split('·')[0].trim() + ' · puntos'); cols.push('% '); cols.push('Nota'); });
    var t = h('table', { class: 't' }, [h('tr', {}, cols.map(function (x) { return h('th', {}, [x]); }))]);
    var csv = [['Alumno', 'Curso'].concat([].concat.apply([], Object.keys(TALLERES).map(function (id) { return [id + ' puntos', id + ' %', id + ' nota']; }))).join(';')];
    lista().forEach(function (r) {
      var fila = [r._as.nombre, nombreCurso(r)], csvf = [r._as.nombre, nombreCurso(r)];
      Object.keys(TALLERES).forEach(function (id) {
        var p = puntosTaller(r, id);
        if (!p) { fila.push('—', '—', '—'); csvf.push('', '', ''); }
        else {
          fila.push(fmt(p.auto + p.ab) + '/' + (p.autoMax + p.abMax) + (p.sinCorregir ? ' *' : ''), Math.round(p.pct) + '%', nf(p.nota));
          csvf.push(fmt(p.auto + p.ab), Math.round(p.pct), nf(p.nota));
        }
      });
      t.appendChild(h('tr', {}, fila.map(function (x) { return h('td', {}, [x]); }))); csv.push(csvf.join(';'));
    });
    panel.appendChild(t);
    panel.appendChild(h('p', { class: 'muted small' }, ['* provisoria: faltan respuestas escritas por corregir. La nota va a la bitácora; aquí la copias a mano o desde el CSV.']));
    panel.appendChild(h('button', { class: 'btn', onclick: function () {
      var blob = new Blob(['\ufeff' + csv.join('\r\n')], { type: 'text/csv;charset=utf-8' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'samurais-notas.csv'; document.body.appendChild(a); a.click(); a.remove();
    } }, ['⬇ Descargar CSV']));
    app.appendChild(panel);
  }
  pinta();
})();
