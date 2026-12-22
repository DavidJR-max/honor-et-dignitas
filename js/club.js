/* Piezas compartidas de la web: escudo, pie de página y utilidades. */
(function () {
  var CREST = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<symbol id="crest" viewBox="0 0 200 240">' +
    '<path d="M100 6 L190 44 Q192 150 100 234 Q8 150 10 44 Z" fill="#fff"/>' +
    '<path d="M100 18 L178 51 Q178 145 100 218 Q22 145 22 51 Z" fill="#0d0d12"/>' +
    '<text x="100" y="92" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="36" fill="#fff" letter-spacing="1">MYSTING</text>' +
    '<text x="100" y="112" text-anchor="middle" font-family="Barlow, sans-serif" font-weight="700" font-size="13" fill="#fff" letter-spacing="4">TEAM FC</text>' +
    '<path d="M70 190 Q58 150 78 128 Q96 112 122 120 L146 128 L128 134 Q134 140 128 146 L114 144 Q122 160 112 180 Q100 196 70 190 Z" fill="#fff"/>' +
    '<path d="M122 120 L146 128 L128 134 Z" fill="#f2c14e"/>' +
    '<path d="M128 134 Q118 138 108 136" stroke="#e2463f" stroke-width="3" fill="none"/>' +
    '<circle cx="118" cy="127" r="3" fill="#0d0d12"/>' +
    '<path d="M78 150 Q90 156 84 170 M88 140 Q100 148 94 162" stroke="#0d0d12" stroke-width="3" fill="none"/>' +
    '</symbol></defs></svg>';
  document.body.insertAdjacentHTML("afterbegin", CREST);

  var here = location.pathname.indexOf("estadisticas") >= 0 ? "" : "estadisticas.html";
  var home = here ? "" : "./";
  document.body.insertAdjacentHTML("beforeend",
    '<footer class="site"><div class="wrap">' +
    '<svg class="crest" aria-hidden="true"><use href="#crest"/></svg>' +
    '<div><h3>El club</h3><a href="' + home + '#actualidad">Actualidad</a><a href="' + home + '#plantilla">Primer equipo</a><a href="' + home + '#fichajes">Fichajes 26/27</a></div>' +
    '<div><h3>Estadísticas</h3><a href="estadisticas.html#partidos">Partidos</a><a href="estadisticas.html#rankings">Rankings</a><a href="estadisticas.html#vestuario">Vestuario</a><a href="estadisticas.html#actualizar">Actualizar datos</a></div>' +
    '<div><h3>Estadio</h3><p>WISMACHISMOPARK</p><p>Patrocinador principal: el bar de enfrente</p></div>' +
    '<p class="legal">Mysting Team FC, club de Clubes Pro de EA SPORTS FC. Web de aficionados, sin relación con EA. Cualquier parecido con exjugadores reales es completamente intencionado.</p>' +
    '</div></footer>');

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function hash(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function initials(name) {
    var w = String(name).replace(/[^\p{L}\p{N} ]/gu, " ").trim().split(/\s+/).filter(Boolean);
    if (!w.length) return "?";
    return (w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2)).toUpperCase();
  }
  /* Escudo genérico del rival: forma de escudo con sus iniciales y un color fijo por nombre */
  function oppCrest(name, cls) {
    var hue = hash(name) % 360;
    return '<svg class="opp-crest ' + (cls || "") + '" viewBox="0 0 200 240" aria-hidden="true">' +
      '<path d="M100 6 L190 44 Q192 150 100 234 Q8 150 10 44 Z" fill="#fff"/>' +
      '<path d="M100 18 L178 51 Q178 145 100 218 Q22 145 22 51 Z" fill="hsl(' + hue + ',45%,32%)"/>' +
      '<path d="M22 120 L178 120 L178 140 L22 140 Z" fill="hsl(' + hue + ',45%,48%)" opacity=".7"/>' +
      '<text x="100" y="112" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-size="64" fill="#fff">' + esc(initials(name)) + '</text></svg>';
  }
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function fecha(ts) { var d = new Date(ts * 1000); return d.getDate() + " de " + MESES[d.getMonth()] + " de " + d.getFullYear(); }
  function hora(ts) { return new Date(ts * 1000).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }); }
  var POS = { goalkeeper: "Portero", defender: "Defensa", midfielder: "Centrocampista", forward: "Delantero" };
  var TIPOS = { league: "Liga", playoff: "Playoff", friendly: "Amistoso" };

  window.Club = { esc: esc, initials: initials, oppCrest: oppCrest, fecha: fecha, hora: hora, POS: POS, TIPOS: TIPOS };
})();
