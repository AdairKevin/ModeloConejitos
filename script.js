/* Los datos vienen de contenido.json (los carga motor.js en window.INVITACION) */
(function () {
  const fecha = new Date(window.INVITACION.evento.inicio);

  /* Entrada */
  const entrada = document.getElementById("entrada");
  const invitacion = document.querySelector(".invitacion");
  const cancion = document.getElementById("cancion");
  document.documentElement.classList.add("cerrada");
  invitacion.inert = true;
  document.getElementById("abrir").addEventListener("click", () => {
    entrada.classList.add("abierta");
    document.documentElement.classList.remove("cerrada");
    invitacion.inert = false;
    if (cancion) cancion.play().catch(() => {}); // si el navegador no deja, queda el botón
    setTimeout(() => entrada.remove(), 1700);
  }, { once: true });

  /* Música: el botón siempre dice lo que está pasando de verdad */
  if (cancion) {
    const boton = document.getElementById("musica");
    const pintar = () => {
      boton.querySelector("span").textContent = cancion.paused ? boton.dataset.tocar : boton.dataset.pausar;
      boton.classList.toggle("sonando", !cancion.paused);
    };
    boton.addEventListener("click", () => (cancion.paused ? cancion.play().catch(() => {}) : cancion.pause()));
    cancion.onplay = cancion.onpause = pintar;
  }

  /* Cuenta regresiva: al llegar la fecha se queda en cero */
  const poner = (id, n) => (document.getElementById(id).textContent = n);
  const contar = () => {
    const s = Math.max(0, Math.floor((fecha - Date.now()) / 1000));
    poner("days", Math.floor(s / 86400));
    poner("hours", Math.floor(s / 3600) % 24);
    poner("minutes", Math.floor(s / 60) % 60);
    poner("seconds", s % 60);
  };
  contar();
  setInterval(contar, 1000);

  /* Calendario del mes del evento */
  const anio = fecha.getFullYear();
  const mes = fecha.getMonth();
  poner("mes", fecha.toLocaleDateString("es-MX", { month: "long", year: "numeric" }));
  document.getElementById("dias").innerHTML =
    "<span></span>".repeat(new Date(anio, mes, 1).getDay()) +
    Array.from({ length: new Date(anio, mes + 1, 0).getDate() }, (_, i) =>
      i + 1 === fecha.getDate() ? '<span class="gran-dia">' + (i + 1) + "</span>" : "<span>" + (i + 1) + "</span>"
    ).join("");
})();

// Aparición suave de cada sección al bajar (solo opacidad y un desplazamiento corto)
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const secciones = document.querySelectorAll(".invitacion > section:not(.portada)");
  const vigia = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visto");
        vigia.unobserve(e.target);
      }
    });
  }, { rootMargin: "0px 0px -12% 0px" });
  secciones.forEach((s) => {
    s.classList.add("revela");
    vigia.observe(s);
  });
}
