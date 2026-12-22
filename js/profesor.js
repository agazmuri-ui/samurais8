/* Panel del profesor: carga los reportes de los alumnos, corrige las respuestas escritas y calcula la nota.
   Las correcciones se guardan solo en este navegador; no se sube nada. */
(function () {
  var app = document.getElementById('app');
  var KC = 'samurais8_prof_corr', KE = 'samurais8_prof_exig';
  var reportes = {};                   // clave alumno -> reporte más reciente
  var corr = rd(KC) || {};
  var exig = +(rd(KE) || CONFIG.EXIGENCIA || 60);
  var tab = 'resumen', tallerSel = 'n1', alumnoSel = null, estado = '';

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
  function lista() { return Object.keys(reportes).map(function (k) { return reportes[k]; }).sort(function (a, b) { return a.usuario.nombre.localeCompare(b.usuario.nombre, 'es'); }); }

  /* corrección: pts por pregunta abierta */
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

  function pinta() {
    app.innerHTML = '';
    app.appendChild(h('div', { class: 'hero-title' }, [h('p', { class: 'kanji' }, ['師範']), h('h1', {}, ['Panel del profesor']), h('p', { class: 'lema' }, ['8° Samurais del Pensamiento'])]));
    var cab = h('div', { class: 'panel' }, [
      h('p', {}, ['Carga los archivos de reporte que entregan tus alumnos (', h('code', {}, ['samurais-reporte-….json']), ').']),
      h('div', { class: 'row' }, [
        (function () { var i = h('input', { type: 'file', accept: '.json', multiple: 'multiple' }); i.addEventListener('change', function () { cargarArchivos(i.files); }); return i; })(),
        G.disponibleProfesor() ? h('button', { class: 'btn', onclick: desdeDrive }, ['Cargar desde Google Drive']) : h('span', { class: 'muted small' }, ['Drive: pendiente de activar (ver LEEME.md)']),
        h('a', { class: 'btn ghost small', href: 'index.html' }, ['← Ir al dojo'])
      ]),
      h('p', { class: 'muted' }, [estado || (lista().length + ' alumno(s) cargado(s).')])
    ]);
    app.appendChild(cab);
    if (!lista().length) return;
    var tabs = h('div', { class: 'tabs' }, [['resumen', 'Resumen del curso'], ['corregir', 'Corregir talleres'], ['notas', 'Notas']].map(function (t) {
      return h('button', { class: 'chip' + (tab === t[0] ? ' on' : ''), onclick: function () { tab = t[0]; pinta(); } }, [t[1]]);
    }));
    app.appendChild(tabs);
    if (tab === 'resumen') resumen(); else if (tab === 'corregir') corregir(); else notas();
  }

  function desdeDrive() {
    estado = 'Conectando con Google…'; pinta();
    G.loginProfesor().then(function () { return G.reportesCompartidos(); }).then(function (arr) {
      var n = 0; arr.forEach(function (r) { if (agregar(r)) n++; }); estado = n + ' reporte(s) desde Drive.'; pinta();
    }).catch(function (e) { estado = 'Error: ' + e.message; pinta(); });
  }

  function resumen() {
    var panel = h('div', { class: 'panel' }, [h('h2', {}, ['Avance en el Juego'])]);
    var t = h('table', { class: 't' }, [h('tr', {}, ['Alumno', 'Curso', 'Cinturón', 'Niveles', 'XP', 'Maestro', 'Taller 1', 'Taller 2', 'Actualizado'].map(function (x) { return h('th', {}, [x]); }))]);
    lista().forEach(function (r) {
      var p = r.progreso, t1 = puntosTaller(r, 'n1'), t2 = puntosTaller(r, 'n2');
      function tc(x) { return x ? Math.round(x.pct) + '%' + (x.sinCorregir ? ' *' : '') : '—'; }
      t.appendChild(h('tr', {}, [r.usuario.nombre, r.usuario.curso, p.cinta, p.niveles + '/' + p.nivelesTotal, String(p.xp), p.final ? '✔' : '', tc(t1), tc(t2), (r.actualizado || '').slice(0, 10)].map(function (x) { return h('td', {}, [x]); })));
    });
    panel.appendChild(t);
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
      return h('option', { value: clave(r), selected: alumnoSel === clave(r) ? 'selected' : false }, [r.usuario.nombre + ' (' + r.usuario.curso + ')' + (p.sinCorregir ? ' · faltan ' + p.sinCorregir : ' ✔')]);
    })));
    selA.addEventListener('change', function () { alumnoSel = selA.value; pinta(); });
    panel.appendChild(h('div', { class: 'row' }, [selT, selA]));
    var r = alumnoSel ? reportes[alumnoSel] : null;
    if (r) {
      var t = r.talleres[tallerSel];
      t.katas.forEach(function (k) {
        k.abiertas.forEach(function (a) {
          var key = ck(r, tallerSel, k.id, a.n), c = corr[key] || {};
          var caja = h('div', { class: 'resp-box' }, [
            h('h3', {}, [k.titulo]), h('p', {}, [a.q]),
            h('div', { class: 'resp' }, [a.texto || '(sin respuesta)'])
          ]);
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
      var fila = [r.usuario.nombre, r.usuario.curso], csvf = [r.usuario.nombre, r.usuario.curso];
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
    panel.appendChild(h('p', { class: 'muted small' }, ['* provisoria: faltan respuestas escritas por corregir. La nota va a la bitácora (U1 40%, U2 30%); aquí la copias a mano o desde el CSV.']));
    panel.appendChild(h('button', { class: 'btn', onclick: function () {
      var blob = new Blob(['\ufeff' + csv.join('\r\n')], { type: 'text/csv;charset=utf-8' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'samurais-notas.csv'; document.body.appendChild(a); a.click(); a.remove();
    } }, ['⬇ Descargar CSV']));
    app.appendChild(panel);
  }
  pinta();
})();
