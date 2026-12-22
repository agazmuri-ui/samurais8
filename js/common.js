/* Funciones compartidas entre el dojo y el panel del profesor. */
window.PTS_ABIERTA = 2;
/* Escala chilena 1.0 a 7.0; el 4.0 corresponde a la exigencia (por defecto 60%). */
window.notaDesdePct = function (pct, exigencia) {
  exigencia = exigencia || 60;
  var n = pct < exigencia ? 1 + 3 * pct / exigencia : 4 + 3 * (pct - exigencia) / (100 - exigencia);
  return Math.round(n * 10) / 10;
};
window.slug = function (s) {
  return (s || 'alumno').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'alumno';
};
window.fmt = function (n) { return (Math.round(n * 100) / 100).toString().replace('.', ','); };
/* Máximos de un taller: preguntas automáticas y puntos de respuestas escritas. */
window.maximosTaller = function (t) {
  var a = 0, o = 0;
  t.katas.forEach(function (id) { KATAS[id].items.forEach(function (it) { if (it.t === 'open') o += PTS_ABIERTA; else a += 1; }); });
  return { auto: a, open: o };
};
/* Cuenta niveles superados (≥70%) y devuelve el rango correspondiente. */
window.nivelesSuperados = function (prog) {
  var n = 0;
  UNIDADES.forEach(function (u) { u.katas.forEach(function (k) { if (prog.niv[k] && prog.niv[k].best >= 70) n++; }); });
  return n;
};
window.rangoDe = function (prog) {
  if (prog.final && prog.final.done) return RANGO_FINAL;
  var n = nivelesSuperados(prog), r = RANGOS[0];
  RANGOS.forEach(function (x) { if (n >= x.n) r = x; });
  return r;
};
window.nivelJugador = function (xp) { return Math.floor(xp / 150) + 1; };
