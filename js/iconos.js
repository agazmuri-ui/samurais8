/* Iconos y emblema en SVG (trazo, heredan el color del texto). */
window.ICO = (function () {
  var D = {
    inicio: '<path d="M4 21V9l2-1V5h3v2h6V5h3v3l2 1v12z"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/>',
    estudio: '<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
    entrenar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200"/>',
    juego: '<path d="M4 3l12 13M20 3L8 16M4 3v3l10 12M20 3v3L10 18M13 19l6-6M11 19l-6-6M17 17l4 4M7 17l-4 4"/>',
    taller: '<path d="M20 3C12 4 7 9 6 17l-2 4M6 17c7 1 12-4 14-14M9 13l6-5"/>',
    avatar: '<path d="M5 20V11a7 7 0 0 1 14 0v9l-5 1v-7h2v-3H8v3h2v7zM12 4V2"/>',
    reporte: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>',
    candado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    corona: '<path d="M3 18L2 7l6 5 4-8 4 8 6-5-1 11zM3 21h18"/>'
  };
  return function (n) { return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (D[n] || '') + '</svg>'; };
})();
window.EMBLEMA = (function () {
  var n = 0;
  return function (espadas) {
    var i = 'em' + (++n);
    var esp = '<g><path d="M118 8 L124 20 L124 132 L112 132 L112 20Z" fill="url(#' + i + 'a)" stroke="#0a0f1c" stroke-width="1.5"/><path d="M118 22V130" stroke="#6b7690" stroke-width="1.5"/><rect x="96" y="132" width="44" height="8" rx="3" fill="url(#' + i + 'o)"/><rect x="113" y="140" width="10" height="26" fill="#3a2414"/><circle cx="118" cy="171" r="7" fill="url(#' + i + 'o)"/></g>';
    return '<svg viewBox="0 0 236 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="' + i + 'o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeab0"/><stop offset=".5" stop-color="#e0ae45"/><stop offset="1" stop-color="#7f5a18"/></linearGradient><linearGradient id="' + i + 'a"><stop offset="0" stop-color="#f7faff"/><stop offset="1" stop-color="#8f9bb5"/></linearGradient><linearGradient id="' + i + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3767b8"/><stop offset="1" stop-color="#0c1c40"/></linearGradient></defs>' +
      (espadas ? '<g transform="translate(0 6) rotate(48 118 95) translate(-9 -9) scale(1.08)">' + esp + '</g><g transform="translate(0 6) rotate(-48 118 95) translate(-9 -9) scale(1.08)">' + esp + '</g>' : '') +
      '<g'+(espadas?' transform="translate(26 24) scale(.78)"':'')+'><path d="M118 18 Q146 34 178 32 Q182 120 118 172 Q54 120 58 32 Q90 34 118 18Z" fill="url(#' + i + 'o)" stroke="#0a0f1c" stroke-width="2"/><path d="M118 29 Q144 43 168 42 Q169 114 118 159 Q67 114 68 42 Q92 43 118 29Z" fill="url(#' + i + 'b)"/>' +
      '<path d="M118 48 Q142 72 136 94 Q133 110 118 112 Q103 110 100 94 Q98 82 108 74 Q109 84 115 86 Q110 66 118 48Z" fill="url(#' + i + 'o)"/><path d="M108 118 H128 L123 142 H113Z" fill="url(#' + i + 'o)"/></g></svg>';
  };
})();
