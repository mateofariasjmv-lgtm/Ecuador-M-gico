// =============================
// MENÚ MÓVIL
// =============================

const burger = document.getElementById("nav-burger");
const navMenu = document.getElementById("nav-menu");

if (burger && navMenu) {
  burger.addEventListener("click", () => {
    navMenu.classList.toggle("show-menu");
  });
}

// =============================
// MODO OSCURO
// =============================

const themeBtn = document.getElementById("theme-toggle");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      themeBtn.textContent = "🌙";
    } else {
      themeBtn.textContent = "☀️";
    }
  });
}

// =============================
// BOTÓN VOLVER ARRIBA
// =============================

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

  if (!backToTop) return;

  if (window.scrollY > 500) {
    backToTop.hidden = false;
  } else {
    backToTop.hidden = true;
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// =============================
// CONTADOR DE ESTADÍSTICAS
// =============================

const counters = document.querySelectorAll(".stat-num");

counters.forEach(counter => {

  const target = +counter.dataset.target;

  let current = 0;

  const updateCounter = () => {

    const increment = target / 100;

    if (current < target) {

      current += increment;

      counter.textContent = Math.floor(current).toLocaleString();

      requestAnimationFrame(updateCounter);

    } else {

      counter.textContent = target.toLocaleString();

    }
  };

  updateCounter();

});

// =============================
// TEMPORIZADOR OFERTA
// =============================

const dias = document.getElementById("timer-dias");
const horas = document.getElementById("timer-horas");
const mins = document.getElementById("timer-mins");
const segs = document.getElementById("timer-segs");

if (dias && horas && mins && segs) {

  const fechaFinal = new Date();
  fechaFinal.setDate(fechaFinal.getDate() + 7);

  setInterval(() => {

    const ahora = new Date();
    const diferencia = fechaFinal - ahora;

    const d = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const h = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diferencia / (1000 * 60)) % 60);
    const s = Math.floor((diferencia / 1000) % 60);

    dias.textContent = String(d).padStart(2, "0");
    horas.textContent = String(h).padStart(2, "0");
    mins.textContent = String(m).padStart(2, "0");
    segs.textContent = String(s).padStart(2, "0");

  }, 1000);
}

// =============================
// FORMULARIO CONTACTO
// =============================

const form = document.getElementById("contact-form");

if (form) {

  form.addEventListener("submit", (e) => {

    e.preventDefault();

    const nombre = document.getElementById("nombre");
    const correo = document.getElementById("correo");
    const mensaje = document.getElementById("mensaje");

    const errorNombre = document.getElementById("err-nombre");
    const success = document.getElementById("form-success");

    let valido = true;

    if (nombre.value.trim().length < 3) {

      errorNombre.textContent =
        "Ingrese un nombre válido";

      valido = false;

    } else {

      errorNombre.textContent = "";

    }

    if (valido) {

      success.hidden = false;

      form.reset();

      setTimeout(() => {

        success.hidden = true;

      }, 3000);
    }

  });
}

// =============================
// FILTRO DESTINOS
// =============================

const filtros = document.querySelectorAll(".filtro-btn");
const destinos = document.querySelectorAll(".destino-card");

filtros.forEach(btn => {

  btn.addEventListener("click", () => {

    const filtro = btn.dataset.filter;

    destinos.forEach(card => {

      if (
        filtro === "all" ||
        card.dataset.region === filtro
      ) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }

    });

  });

});

// =============================
// ANIMACIÓN AL HACER SCROLL
// =============================

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

    }

  });

}, {
  threshold: 0.2
});

document
  .querySelectorAll(
    ".destino-card,.hotel-card,.rest-card,.oferta-card,.stat"
  )
  .forEach(el => observer.observe(el));

// =============================
// MODAL DEMO
// =============================

const modalOverlay =
  document.getElementById("modal-overlay");

const modalContent =
  document.getElementById("modal-content");

const modalClose =
  document.getElementById("modal-close");

document
  .querySelectorAll(".btn-ver-mas")
  .forEach(btn => {

    btn.addEventListener("click", () => {

      modalOverlay.hidden = false;

      modalContent.innerHTML = `
        <h2>Quito</h2>
        <p>
          Capital del Ecuador y Patrimonio Cultural
          de la Humanidad.
        </p>
      `;
    });

  });

if (modalClose) {

  modalClose.addEventListener("click", () => {

    modalOverlay.hidden = true;

  });

}