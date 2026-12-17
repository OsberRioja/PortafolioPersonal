(function () {
  var raiz = document.documentElement;
  var norm = function (s) { return s.replace(/\s+/g, " ").trim(); };

  /* ---- Tema ---- */
  var botonTema = document.getElementById("tema");
  function temaActual() {
    if (raiz.dataset.tema) return raiz.dataset.tema;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
  }
  botonTema.addEventListener("click", function () {
    var nuevo = temaActual() === "oscuro" ? "claro" : "oscuro";
    raiz.dataset.tema = nuevo;
    try { localStorage.setItem("tema", nuevo); } catch (e) {}
  });

  /* ---- Idioma: recorre los textos de la página y los sustituye con window.EN ---- */
  var EN = window.EN || {};
  var ATTRS = ["alt", "aria-label"];
  var nodos = [], attrs = [];

  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      var p = n.parentNode.nodeName;
      return p === "SCRIPT" || p === "STYLE" || !norm(n.nodeValue) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) nodos.push({ n: walker.currentNode, es: walker.currentNode.nodeValue });

  document.querySelectorAll("[alt],[aria-label]").forEach(function (el) {
    ATTRS.forEach(function (a) { if (el.hasAttribute(a)) attrs.push({ el: el, a: a, es: el.getAttribute(a) }); });
  });
  var meta = document.querySelector('meta[name="description"]');
  var esTitulo = document.title, esMeta = meta && meta.content;
  var botonIdioma = document.getElementById("idioma");
  var faltan = [];

  function aplicar(lang) {
    var en = lang === "en";
    faltan = [];
    nodos.forEach(function (o) {
      var t = en && EN[norm(o.es)];
      if (en && !t) faltan.push(norm(o.es));
      o.n.nodeValue = t ? o.es.match(/^\s*/)[0] + t + o.es.match(/\s*$/)[0] : o.es;
    });
    attrs.forEach(function (o) {
      var t = en && EN[norm(o.es)];
      o.el.setAttribute(o.a, t || o.es);
    });
    if (meta) meta.content = (en && EN[norm(esMeta)]) || esMeta;
    raiz.lang = lang;
    botonIdioma.textContent = en ? "ES" : "EN";
    document.getElementById("whatsapp").href = "https://wa.me/59160733137?text=" + encodeURIComponent(window.WA[lang]);
    if (/i18n/.test(location.search) && faltan.length) console.info("Sin traducción:", faltan);
    try { localStorage.setItem("idioma", lang); } catch (e) {}
  }

  var guardado = null;
  try { guardado = localStorage.getItem("idioma"); } catch (e) {}
  var inicial = guardado || ((navigator.language || "es").slice(0, 2) === "es" ? "es" : "en");
  aplicar(inicial);
  botonIdioma.addEventListener("click", function () { aplicar(raiz.lang === "en" ? "es" : "en"); });

  document.getElementById("anio").textContent = new Date().getFullYear();
})();