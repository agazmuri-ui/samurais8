/* Perfiles y progreso. Todo queda en el navegador de este computador;
   si el alumno entra con Google, además se copia a su propio Drive (carpeta oculta de la app). */
window.Store = (function () {
  var KP = 'samurais8_perfiles', cur = null, prog = null, timer = null, nube = false;
  function rd(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function wr(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function vacio() {
    return { v: 2, xp: 0, niv: {}, items: {}, final: null,
      avatar: { piel: 0, tunica: 0, pelo: 0, acc: 'ninguno', espada: false, largo: false },
      talleres: {}, practica: { preguntas: 0, aciertos: 0, mejorRacha: 0 }, reporteId: null, upd: 0 };
  }
  var S = {
    perfiles: function () { return rd(KP) || {}; },
    crear: function (p) { var ps = S.perfiles(); ps[p.id] = p; wr(KP, ps); },
    actualizarPerfil: function (id, cambios) { var ps = S.perfiles(); if (ps[id]) { Object.assign(ps[id], cambios); wr(KP, ps); } },
    perfil: function () { return cur ? S.perfiles()[cur] : null; },
    id: function () { return cur; },
    prog: function () { return prog; },
    entrar: function (id, usaNube) {
      cur = id; nube = !!usaNube;
      prog = Object.assign(vacio(), rd('samurais8_prog_' + id) || {});
      return prog;
    },
    fusionar: function (remoto) {            // gana el que se guardó más tarde
      if (remoto && remoto.upd > prog.upd) { prog = Object.assign(vacio(), remoto); wr('samurais8_prog_' + cur, prog); }
    },
    guardar: function () {
      if (!cur) return;
      prog.upd = Date.now(); wr('samurais8_prog_' + cur, prog);
      if (nube && window.G && G.disponible()) {
        clearTimeout(timer);
        timer = setTimeout(function () { G.guardarProgreso(prog).catch(function (e) { console.warn('Drive:', e.message); }); }, 2500);
      }
    },
    salir: function () { cur = null; prog = null; nube = false; },
    borrar: function (id) {
      var ps = S.perfiles(); delete ps[id]; wr(KP, ps);
      try { localStorage.removeItem('samurais8_prog_' + id); } catch (e) {}
    }
  };
  return S;
})();
