/* Avatar samurái en SVG. La cinta cambia según el rango; los accesorios se desbloquean con XP y niveles. */
window.AVATAR = (function () {
  var PIEL = ['#f6d3b3', '#e8b98f', '#c98f62', '#8d5a3a', '#5c3a26'];
  var KIMONO = [{ n: 'Rojo carmesí', c: '#b3202a' }, { n: 'Azul noche', c: '#1f3a6e' }, { n: 'Verde bosque', c: '#1f6b4a' }, { n: 'Morado', c: '#5b2a86' }, { n: 'Gris ceniza', c: '#4a4a52' }];
  var PELO = [{ n: 'Negro', c: '#16161a' }, { n: 'Castaño', c: '#5a3820' }, { n: 'Rubio', c: '#d4a843' }, { n: 'Rojizo', c: '#a8431f' }, { n: 'Plata', c: '#c9ccd6' }];
  /* Accesorios: id, nombre, requisito (xp) */
  var ACCS = [
    { id: 'ninguno', n: 'Sin accesorio', xp: 0 },
    { id: 'hachimaki', n: 'Cinta de frente', xp: 0 },
    { id: 'kabuto', n: 'Casco kabuto', xp: 300 },
    { id: 'mascara', n: 'Máscara oni', xp: 700 },
    { id: 'corona', n: 'Corona de laureles', xp: 1200 }
  ];
  function accesorio(id) {
    if (id === 'hachimaki') return '<rect x="38" y="31" width="44" height="7" fill="#fff"/><circle cx="60" cy="34.5" r="3.2" fill="#c8102e"/><path d="M82 34 l12 -4 l-4 9z M82 36 l14 4 l-6 4z" fill="#fff"/>';
    if (id === 'kabuto') return '<path d="M34 40 Q60 6 86 40 L80 42 Q60 22 40 42Z" fill="#2b2b33" stroke="#d9a400" stroke-width="2"/><path d="M60 8 L52 24 L60 20 L68 24Z" fill="#d9a400"/><path d="M36 40 Q60 30 84 40 L84 46 Q60 38 36 46Z" fill="#4a4a55"/>';
    if (id === 'mascara') return '<path d="M44 50 Q60 44 76 50 L74 64 Q60 70 46 64Z" fill="#b3202a" stroke="#16161a" stroke-width="2"/><path d="M48 54 l8 4 M72 54 l-8 4" stroke="#fff" stroke-width="2.4"/><path d="M52 66 l3 4 l3 -4 l3 4 l3 -4 l3 4" stroke="#fff" stroke-width="1.5" fill="none"/>';
    if (id === 'corona') return '<path d="M36 36 q-6 -8 2 -16 M36 36 q-8 -2 -6 -12 M84 36 q6 -8 -2 -16 M84 36 q8 -2 6 -12" stroke="#2e9e5b" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="22" r="3" fill="#f5c518"/>';
    return '';
  }
  function svg(o, rangoColor, opts) {
    o = o || {}; opts = opts || {};
    var piel = PIEL[o.piel || 0], kim = KIMONO[o.kimono || 0].c, pelo = PELO[o.pelo || 0].c;
    var cinta = rangoColor || '#f2f2f2';
    var aura = opts.aura ? '<defs><radialGradient id="au"><stop offset="0" stop-color="#ffd966" stop-opacity=".75"/><stop offset="1" stop-color="#ffd966" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="80" r="62" fill="url(#au)" class="aura"/>' : '';
    var katana = opts.katana ? '<g transform="rotate(28 100 100)"><rect x="96" y="40" width="4" height="82" fill="#e6e8ee" stroke="#8b8fa0" stroke-width="1"/><rect x="92" y="120" width="12" height="4" fill="#d9a400"/><rect x="95" y="124" width="6" height="18" fill="#2b2b33"/></g>' : '';
    var acc = o.acc || 'ninguno';
    return '<svg viewBox="0 0 120 170" class="avatar-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar samurái">' + aura +
      '<ellipse cx="60" cy="164" rx="34" ry="5" fill="rgba(0,0,0,.35)"/>' +
      '<path d="M30 168 L36 102 Q60 92 84 102 L90 168Z" fill="#1c1c22"/>' + /* hakama */
      '<path d="M32 100 Q60 84 88 100 L94 150 L26 150Z" fill="' + kim + '"/>' +
      '<path d="M52 92 L60 118 L68 92" fill="#f2efe6" opacity=".95"/>' +
      '<path d="M26 110 L14 140 L26 144 L38 112Z M94 110 L106 140 L94 144 L82 112Z" fill="' + kim + '"/>' +
      '<rect x="30" y="118" width="60" height="9" rx="2" fill="' + cinta + '" stroke="#16161a" stroke-width="1.5"/>' +
      '<path d="M62 127 L66 150 L74 148 L68 127Z" fill="' + cinta + '" stroke="#16161a" stroke-width="1.2"/>' +
      '<rect x="52" y="76" width="16" height="16" fill="' + piel + '"/>' +
      '<ellipse cx="60" cy="56" rx="24" ry="27" fill="' + piel + '"/>' +
      '<path d="M36 52 Q36 24 60 24 Q84 24 84 52 Q76 38 60 38 Q44 38 36 52Z" fill="' + pelo + '"/>' +
      '<circle cx="60" cy="18" r="8" fill="' + pelo + '"/><rect x="57" y="22" width="6" height="8" fill="' + pelo + '"/>' +
      '<ellipse cx="50" cy="58" rx="3" ry="3.6" fill="#16161a"/><ellipse cx="70" cy="58" rx="3" ry="3.6" fill="#16161a"/>' +
      '<circle cx="51" cy="57" r="1" fill="#fff"/><circle cx="71" cy="57" r="1" fill="#fff"/>' +
      '<path d="M45 50 Q50 47 55 50 M65 50 Q70 47 75 50" stroke="#16161a" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M54 70 Q60 74 66 70" stroke="#7a3b2a" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      acc_(acc) + katana + '</svg>';
  }
  function acc_(id) { return accesorio(id); }
  return { PIEL: PIEL, KIMONO: KIMONO, PELO: PELO, ACCS: ACCS, svg: svg };
})();
