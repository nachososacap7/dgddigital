document.addEventListener("DOMContentLoaded", () => {
    // ========== LIGHTBOX ==========
    const imagenes = document.querySelectorAll(".galeria img");
    const lightbox = document.getElementById("lightbox");
    const imagenGrande = document.getElementById("imagen-grande");
    const cerrar = document.getElementById("cerrar");
    const prev = document.getElementById("prev");
    const next = document.getElementById("next");
    const contadorSpan = document.getElementById("contador-lightbox");
  
    if (lightbox && imagenGrande) {
      let lista = [];
      let indice = 0;
  
      imagenes.forEach((img, i) => {
        lista.push(img.src);
        img.addEventListener("click", () => {
          indice = i;
          abrir();
        });
      });
  
      function actualizarContador() {
        if (contadorSpan) contadorSpan.textContent = `${indice + 1} / ${lista.length}`;
      }
  
      function abrir() {
        lightbox.style.display = "flex";
        imagenGrande.src = lista[indice];
        document.body.style.overflow = "hidden";
        actualizarContador();
      }
  
      function cerrarLightbox() {
        lightbox.style.display = "none";
        document.body.style.overflow = "auto";
      }
  
      if (cerrar) cerrar.addEventListener("click", cerrarLightbox);
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) cerrarLightbox();
      });
  
      if (prev) {
        prev.addEventListener("click", (e) => {
          e.stopPropagation();
          indice = (indice - 1 + lista.length) % lista.length;
          imagenGrande.src = lista[indice];
          actualizarContador();
        });
      }
  
      if (next) {
        next.addEventListener("click", (e) => {
          e.stopPropagation();
          indice = (indice + 1) % lista.length;
          imagenGrande.src = lista[indice];
          actualizarContador();
        });
      }
  
      document.addEventListener("keydown", (e) => {
        if (lightbox.style.display === "flex") {
          if (e.key === "Escape") cerrarLightbox();
          if (e.key === "ArrowLeft") prev?.click();
          if (e.key === "ArrowRight") next?.click();
        }
      });
    }
  
    // ========== FILTROS ==========
    const filtros = document.querySelectorAll('.filtro-btn');
    const proyectos = document.querySelectorAll('.proyecto');
  
    filtros.forEach(btn => {
      btn.addEventListener('click', () => {
        filtros.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const categoria = btn.dataset.categoria;
        proyectos.forEach(proy => {
          const proyCategoria = proy.dataset.categoria;
          if (categoria === 'todos' || proyCategoria === categoria) {
            proy.style.display = 'block';
            proy.style.animation = 'fadeIn 0.4s ease';
          } else {
            proy.style.display = 'none';
          }
        });
      });
    });
  
    // ========== REVEAL ANIMATION ==========
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.2 });
    revealElements.forEach(el => observer.observe(el));
  
    // ========== CONTADORES ESTADÍSTICAS ==========
    const statNumbers = document.querySelectorAll('.stat-number');
    let counted = false;
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          counted = true;
          statNumbers.forEach(el => {
            const target = parseInt(el.getAttribute('data-target'));
            let current = 0;
            const increment = target / 50;
            const updateCounter = () => {
              current += increment;
              if (current < target) {
                el.innerText = Math.floor(current);
                requestAnimationFrame(updateCounter);
              } else {
                el.innerText = target;
              }
            };
            updateCounter();
          });
        }
      });
    }, { threshold: 0.5 });
    const statsSection = document.querySelector('.stats');
    if (statsSection) countObserver.observe(statsSection);
  
    // ========== TYPEWRITER ==========
    const typedTextSpan = document.querySelector('.typed-text');
    if (typedTextSpan) {
      const textArray = ["Diseño Gráfico", "Profesional"];
      let textArrayIndex = 0;
      let charIndex = 0;
      let isDeleting = false;
  
      function type() {
        const currentText = textArray[textArrayIndex];
        if (isDeleting) {
          typedTextSpan.textContent = currentText.substring(0, charIndex - 1);
          charIndex--;
        } else {
          typedTextSpan.textContent = currentText.substring(0, charIndex + 1);
          charIndex++;
        }
  
        if (!isDeleting && charIndex === currentText.length) {
          isDeleting = true;
          setTimeout(type, 1500);
        } else if (isDeleting && charIndex === 0) {
          isDeleting = false;
          textArrayIndex = (textArrayIndex + 1) % textArray.length;
          setTimeout(type, 500);
        } else {
          setTimeout(type, isDeleting ? 50 : 100);
        }
      }
      type();
    }
  
    // ========== BOTÓN VOLVER ARRIBA ==========
    const goTopBtn = document.getElementById("goTopBtn");
    if (goTopBtn) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 500) goTopBtn.classList.add("show");
        else goTopBtn.classList.remove("show");
      });
      goTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  });
  
  // Añadir animación fadeIn
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(styleSheet);