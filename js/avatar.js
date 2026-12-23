/* Avatar guerrero en SVG. El escudo y la armadura dependen del rango (opts.tier 0 a 6);
   los accesorios se desbloquean con XP y la espada con niveles. */
window.AVATAR = (function () {
  var PIEL = ['#f0c8a4', '#dca97c', '#bd8255', '#87563a', '#583826'];
  var TUNICA = [{ n: 'Azul real', c: '#234c94' }, { n: 'Carmesí', c: '#8f1d2c' }, { n: 'Verde bosque', c: '#1d5f43' }, { n: 'Púrpura', c: '#53277a' }, { n: 'Gris acero', c: '#4d5362' }];
  var PELO = [{ n: 'Negro', c: '#1b1b22' }, { n: 'Castaño', c: '#5a371e' }, { n: 'Rubio', c: '#c79c43' }, { n: 'Rojizo', c: '#9a3f1e' }, { n: 'Plata', c: '#bcc0cc' }];
  var ACCS = [
    { id: 'ninguno', n: 'Sin accesorio', xp: 0 },
    { id: 'cinta', n: 'Cinta de cuero', xp: 0 },
    { id: 'yelmo', n: 'Yelmo con penacho', xp: 300 },
    { id: 'mascara', n: 'Máscara de hierro', xp: 700 },
    { id: 'corona', n: 'Corona de laureles', xp: 1200 }
  ];
  var serie = 0;
  function mix(hex, con, f) {
    var a = parseInt(hex.slice(1), 16), b = parseInt(con.slice(1), 16), r = '#';
    [16, 8, 0].forEach(function (s) { var x = (a >> s) & 255, y = (b >> s) & 255; r += ('0' + Math.round(x + (y - x) * f).toString(16)).slice(-2); });
    return r;
  }
  function osc(c, f) { return mix(c, '#000000', f); }
  function cla(c, f) { return mix(c, '#ffffff', f); }
  function p(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '" ' + (extra || '') + '/>'; }
  function espejo(s) { return s + '<g transform="matrix(-1 0 0 1 240 0)">' + s + '</g>'; }

  function svg(o, rangoColor, opts) {
    o = o || {}; opts = opts || {};
    var id = 'av' + (++serie), t = opts.tier || 0, acc = o.acc || 'ninguno', yel = acc === 'yelmo';
    var piel = PIEL[o.piel || 0], tun = TUNICA[o.tunica || 0].c, pelo = PELO[o.pelo || 0].c, esc = rangoColor || '#f2f2f2';
    function g(n, a, b, h) { return '<linearGradient id="' + id + n + '" x1="0" y1="0" x2="' + (h ? 1 : 0.3) + '" y2="' + (h ? 0 : 1) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
    function u(n) { return 'url(#' + id + n + ')'; }
    var filo = t >= 3 ? u('oro') : '#59627a', L = 'stroke="#070a12" stroke-width="1.6" stroke-linejoin="round"';
    var s = '<defs>' + g('tun', cla(tun, 0.14), osc(tun, 0.6)) + g('piel', cla(piel, 0.08), osc(piel, 0.42), true) + g('pelo', cla(pelo, 0.2), osc(pelo, 0.5)) +
      g('esc', cla(esc, 0.25), osc(esc, 0.4)) + g('oro', '#ffe9a8', '#94691c') + g('ace', '#dfe6f4', '#4b556d') + g('ace2', '#aab5cb', '#2c3447') + g('cue', '#7a4d2a', '#2b180c') + g('capa', cla(tun, 0.04), '#05070d') +
      '<radialGradient id="' + id + 'au"><stop offset="0" stop-color="#ffd966" stop-opacity=".8"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs>';

    if (opts.aura) s += '<circle cx="120" cy="140" r="118" fill="' + u('au') + '" class="aura"/>';
    if (t >= 4) s += p('M66 146 Q22 216 8 334 L232 334 Q218 216 174 146Z', u('capa'), L);
    if (opts.espada) s += '<g transform="rotate(-34 120 170)"><rect x="112" y="62" width="16" height="230" rx="4" fill="' + u('cue') + '" ' + L + '/><rect x="94" y="52" width="52" height="9" rx="3" fill="' + u('oro') + '" ' + L + '/><rect x="114" y="14" width="12" height="38" fill="#2b180c"/><path d="M114 22h12M114 30h12M114 38h12M114 46h12" stroke="#94691c" stroke-width="2"/><circle cx="120" cy="9" r="8" fill="' + u('oro') + '" ' + L + '/></g>';
    if (o.largo) s += p('M86 60 Q72 110 78 158 Q100 170 120 160 Q140 170 162 158 Q168 110 154 60Z', u('pelo'), L);

    /* piernas y faldón de cuero */
    s += p('M70 286 L170 286 L184 340 L56 340Z', '#141926', L);
    [60, 81, 102, 123, 144, 165].forEach(function (x, i) { var d = i < 3 ? -4 + i : i - 1; s += p('M' + x + ' 280 h17 l' + d + ' 42 q-8 8 -17 0Z', u('cue'), L) + '<circle cx="' + (x + 8 + d) + '" cy="316" r="2.600" fill="' + filo + '"/>'; });
    /* brazos */
    s += espejo(p('M68 148 Q42 156 36 204 L30 244 L62 248 L74 200Z', u('tun'), L) + p('M31 240 L62 244 L54 282 Q42 288 28 280Z', u('piel'), L) + p('M28 278 Q42 286 54 280 L54 298 Q40 306 28 296Z', u('piel'), L) +
      p('M28 238 L64 242 L55 278 Q42 284 27 277Z', t >= 1 ? u('ace2') : u('cue'), L) + '<path d="M29 249 L61 253 M28 266 L57 269" stroke="' + filo + '" stroke-width="2.200"/>');
    /* torso */
    s += p('M66 150 Q92 134 103 134 L137 134 Q148 134 174 150 L176 290 L64 290Z', u('tun'), L);
    s += p('M102 104 L101 138 Q120 154 139 138 L138 104Z', osc(piel, 0.36)) + p('M97 134 Q120 160 143 134 L147 140 Q120 170 93 140Z', osc(tun, 0.45), L);
    if (t >= 1) {
      s += p('M76 158 Q88 150 94 144 Q120 172 146 144 Q152 150 164 158 L170 210 Q168 246 160 262 Q120 278 80 262 Q72 246 70 210Z', u('ace'), L);
      s += p('M120 166 Q134 160 146 144 Q152 150 164 158 L170 210 Q168 246 160 262 Q140 270 120 270Z', '#000', 'opacity=".2"');
      s += '<path d="M76 196 Q98 214 120 198 Q142 214 164 196 M120 170 V262 M92 224 Q106 232 118 226 M122 226 Q134 232 148 224 M94 244 Q106 250 118 245 M122 245 Q134 250 146 244" stroke="#3a4357" stroke-width="2" fill="none"/><path d="M94 144 Q120 172 146 144" stroke="' + filo + '" stroke-width="4" fill="none"/>';
    } else s += p('M80 146 L92 140 L156 262 L146 270Z', u('cue'), L);
    /* hombreras */
    if (t >= 2) s += espejo(p('M34 196 Q32 176 44 170 L74 178 L68 204 Q50 208 34 196Z', u('ace2'), L) + p('M32 178 Q34 142 72 140 Q86 148 82 172 Q56 190 32 178Z', u('ace'), L) + '<path d="M33 177 Q56 189 82 171" stroke="' + filo + '" stroke-width="4" fill="none"/><circle cx="58" cy="159" r="4" fill="' + filo + '"/>');
    /* cinturón */
    s += p('M66 262 Q120 280 174 262 L175 280 Q120 298 65 280Z', u('cue'), L) + '<rect x="107" y="266" width="26" height="24" rx="3" fill="' + filo + '" ' + L + '/><rect x="114" y="272" width="12" height="12" fill="#1a1008"/>';
    if (t >= 4) s += espejo('<circle cx="90" cy="150" r="7" fill="' + u('oro') + '" ' + L + '/>') + '<path d="M90 152 Q120 178 150 152" stroke="#e0ae45" stroke-width="2.500" fill="none"/>';

    /* cabeza */
    s += p('M88 68 Q88 38 120 36 Q152 38 152 68 L149 94 Q141 112 120 122 Q99 112 91 94Z', u('piel'), L);
    s += p('M121 40 Q152 40 152 68 L149 94 Q141 112 120 122 Q133 100 128 84 L122 74Z', '#000', 'opacity=".15"');
    s += espejo(p('M97 82 Q107 74 116 83 Q106 89 97 82Z', '#f7f2ea') + '<circle cx="108" cy="81.500" r="3.800" fill="' + (opts.aura ? '#d9960f' : '#1b1310') + '"/><path d="M96 82 Q106 73 117 83" stroke="#120d0c" stroke-width="2.200" fill="none"/>' + p('M95 71 L116 75.500 L117 71 L99 65.500Z', osc(pelo, 0.35)));
    s += '<path d="M121 83 L125 96 L117 97" stroke="' + osc(piel, 0.5) + '" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M110 107 Q121 108 131 105" stroke="' + osc(piel, 0.62) + '" stroke-width="2.400" fill="none" stroke-linecap="round"/>';
    if (!yel) {
      if (o.largo) s += p('M84 92 Q76 28 120 24 Q164 28 156 92 L150 70 Q144 48 124 42 Q112 60 91 68Z', u('pelo'), L) + espejo(p('M86 72 Q80 104 84 136 L95 124 Q90 98 92 70Z', u('pelo'), L));
      else s += p('M85 78 Q76 44 92 32 L96 36 Q104 20 116 24 L120 28 Q138 16 148 34 Q164 44 155 78 L150 64 L144 54 L138 60 L130 50 L120 60 L112 50 L104 60 L98 54 L91 66Z', u('pelo'), L);
    }
    if (acc === 'cinta') s += p('M86 58 Q120 46 154 58 L153 67 Q120 55 87 67Z', u('cue'), L) + '<path d="M120 47 L127 56 L120 65 L113 56Z" fill="#e0ae45" stroke="#070a12"/>';
    if (acc === 'mascara') s += p('M89 72 Q104 66 120 74 Q136 66 151 72 L148 98 L134 104 L128 92 L120 100 L112 92 L106 104 L92 98Z', u('ace'), L) + espejo(p('M97 83 Q107 75 116 84 Q106 90 97 83Z', '#0a0d16') + '<circle cx="108" cy="82.500" r="2.600" fill="#ffe9a8"/>') + '<path d="M120 74 V98" stroke="#3a4357" stroke-width="2"/>';
    if (acc === 'corona') { var hojas = ''; [[86, 66, -12], [84, 53, 6], [88, 41, 28], [97, 31, 50], [109, 26, 72]].forEach(function (q) { hojas += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="4.500" ry="10" transform="rotate(' + q[2] + ' ' + q[0] + ' ' + q[1] + ')" fill="' + u('oro') + '" stroke="#5e430f" stroke-width="1"/>'; }); s += espejo(hojas); }
    if (yel) {
      s += p('M112 24 Q104 2 130 2 Q176 4 184 62 Q186 92 176 116 Q174 64 150 36 Q136 22 128 26Z', u('tun'), L) + '<path d="M130 10 Q164 16 175 70 M124 14 Q154 20 168 60" stroke="' + osc(tun, 0.5) + '" stroke-width="2" fill="none"/>';
      s += p('M82 112 Q74 22 120 20 Q166 22 158 112 L138 122 L134 90 Q148 88 150 72 L128 70 L125 104 L115 104 L112 70 L90 72 Q92 88 106 90 L102 122Z', u('ace'), L) + p('M120 20 Q166 22 158 112 L138 122 L134 90 Q148 88 150 72 L128 70 L125 104 L120 104Z', '#000', 'opacity=".22"');
      s += '<path d="M90 71 L112 69 L115 104 L125 104 L128 69 L150 71" stroke="' + filo + '" stroke-width="3" fill="none"/><path d="M84 58 Q120 44 156 58" stroke="' + filo + '" stroke-width="4" fill="none"/>' + p('M113 22 L120 14 L127 22 L124 52 L116 52Z', filo, L);
    }
    /* escudo del rango */
    s += '<g>' + p('M178 196 Q200 208 226 206 Q230 272 178 312 Q126 272 130 206 Q156 208 178 196Z', t >= 3 ? u('oro') : u('ace'), L) + p('M178 205 Q198 215 218 214 Q219 266 178 300 Q137 266 138 214 Q158 215 178 205Z', u('esc'), L) +
      '<path d="M178 205 V300" stroke="#000" stroke-opacity=".18" stroke-width="2"/>' + p('M178 222 Q194 238 190 253 Q188 264 178 265 Q168 264 166 253 Q165 245 171 240 Q172 246 176 247 Q173 234 178 222Z', opts.tier === 6 ? u('oro') : osc(esc, 0.62)) + p('M171 269 H185 L182 284 H174Z', opts.tier === 6 ? u('oro') : osc(esc, 0.62)) + '</g>';
    return '<svg viewBox="0 0 240 340" class="avatar-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar guerrero">' + s + '</svg>';
  }
  return { PIEL: PIEL, TUNICA: TUNICA, PELO: PELO, ACCS: ACCS, svg: svg };
})();
