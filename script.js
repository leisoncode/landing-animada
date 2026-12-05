document.body.classList.add("js");

const elementos = document.querySelectorAll(".aparece");

const observador = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.2 }
);

elementos.forEach(function (elemento) {
  observador.observe(elemento);
});