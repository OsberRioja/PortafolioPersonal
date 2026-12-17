(function () {
  var raiz = document.documentElement;
  var boton = document.getElementById("tema");

  function temaActual() {
    if (raiz.dataset.tema) return raiz.dataset.tema;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
  }

  boton.addEventListener("click", function () {
    var nuevo = temaActual() === "oscuro" ? "claro" : "oscuro";
    raiz.dataset.tema = nuevo;
    try { localStorage.setItem("tema", nuevo); } catch (e) {}
  });

  document.getElementById("anio").textContent = new Date().getFullYear();
})();