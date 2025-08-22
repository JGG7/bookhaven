const toggle = document.getElementById("darkToggle");
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });

document.querySelector("#darkModeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

    const body = document.body;
    const darkToggle = document.getElementById('darkToggle');
    const DARK_KEY = 'bh_dark';
    const applyDark = (v)=> body.classList.toggle('dark-mode', v === '1');
    applyDark(localStorage.getItem(DARK_KEY));
    darkToggle.addEventListener('click', ()=>{
      const next = body.classList.contains('dark-mode') ? '0' : '1';
      localStorage.setItem(DARK_KEY, next);
      applyDark(next);
    });

    const q = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearch');
    const cards = [...document.querySelectorAll('.book-card')];
    function filter(){
      const term = (q.value || '').toLowerCase().trim();
      cards.forEach(c=>{
        const t = (c.dataset.title + ' ' + c.dataset.author).toLowerCase();
        c.classList.toggle('hidden', term && !t.includes(term));
      });
    }
    q.addEventListener('input', filter);
    clearBtn.addEventListener('click', ()=>{ q.value=''; filter(); q.focus(); });

    const FAV_KEY = 'bh_favs';
    const getFavs = ()=> new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
    const saveFavs = (set)=> localStorage.setItem(FAV_KEY, JSON.stringify([...set]));
    const favBtns = document.querySelectorAll('.fav-btn');

    function paintFav(btn, isFav){
      const icon = btn.querySelector('i');
      if(isFav){ btn.classList.replace('btn-outline-secondary','btn-secondary'); icon.classList.replace('fa-regular','fa-solid'); btn.innerHTML = '<i class="fa-solid fa-heart me-1"></i> En favoritos'; }
      else { btn.classList.replace('btn-secondary','btn-outline-secondary'); icon.classList.replace('fa-solid','fa-regular'); btn.innerHTML = '<i class="fa-regular fa-heart me-1"></i> Favorito'; }
    }

    let favs = getFavs();
    favBtns.forEach(btn=>{
      const id = btn.dataset.id;
      paintFav(btn, favs.has(id));
      btn.addEventListener('click', ()=>{
        if(favs.has(id)) favs.delete(id); else favs.add(id);
        paintFav(btn, favs.has(id));
        saveFavs(favs);
      });
    });

    // CHAT
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");

function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.className = `chat-message ${type}`;
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener("click", () => {
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  chatInput.value = "";
  // Respuesta simulada
  setTimeout(() => {
    addMessage("¡Qué buena reflexión! 📖", "bot");
  }, 800);
});

// 🎵 AMBIENTE MUSICAL
const musicToggle = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");
let playing = false;

musicToggle.addEventListener("click", () => {
  if (playing) {
    bgMusic.pause();
    musicToggle.innerHTML = '<i class="fa-solid fa-music"></i>';
  } else {
    bgMusic.play();
    musicToggle.innerHTML = '<i class="fa-solid fa-pause"></i>';
  }
  playing = !playing;
});

document.addEventListener('DOMContentLoaded', () => {
  const musicToggle = document.getElementById('musicToggle');
  const bgMusic     = document.getElementById('bgMusic');

  if (!musicToggle || !bgMusic) {
    console.warn('🎵 No se encontró musicToggle o bgMusic en el DOM.');
    return;
  }

  const MUSIC_KEY = 'bh_music_on';
  let playing = false;

  // UI helper
  const updateUI = () => {
    musicToggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
    musicToggle.innerHTML = playing
      ? '<i class="fa-solid fa-pause"></i>'
      : '<i class="fa-solid fa-music"></i>';
  };

  // Play con manejo de errores (autoplay policy, etc.)
  const playMusic = async () => {
    try {
      if (bgMusic.getAttribute('preload') === 'none') {
        bgMusic.setAttribute('preload', 'auto');
      }
      bgMusic.volume = 0.6; // opcional
      await bgMusic.play(); // debe estar dentro de un gesto de usuario (click)
      playing = true;
      localStorage.setItem(MUSIC_KEY, '1');
      updateUI();
    } catch (err) {
      console.warn('🎵 No se pudo reproducir:', err?.name, err?.message);
      // Mensaje visual rápido
      musicToggle.classList.add('shake');
      setTimeout(() => musicToggle.classList.remove('shake'), 600);
      // Dependiendo del navegador, puede requerir otro click o que el dispositivo no esté en silencio (iOS).
    }
  };

  const pauseMusic = () => {
    bgMusic.pause();
    playing = false;
    localStorage.setItem(MUSIC_KEY, '0');
    updateUI();
  };

  musicToggle.addEventListener('click', () => {
    playing ? pauseMusic() : playMusic();
  });

  // Restaurar estado (no forzamos autoplay; solo actualizamos el icono)
  if (localStorage.getItem(MUSIC_KEY) === '1') {
    playing = false; // aún no suena hasta que el usuario pulse
    updateUI();      // muestra icono de "play" o deja el de música según prefieras
  } else {
    updateUI();
  }
});

// FORMULARIO CLUB
const clubForm = document.getElementById("clubForm");
const formMsg = document.getElementById("formMsg");

if (clubForm) {
  clubForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const correo = document.getElementById("correo").value.trim();

    if (!nombre || !apellido || !telefono || !correo) {
      formMsg.textContent = "Por favor completa todos los campos.";
      formMsg.style.color = "red";
      return;
    }

    // Guardamos datos en localStorage (simulación)
    const inscripcion = { nombre, apellido, telefono, correo };
    let inscritos = JSON.parse(localStorage.getItem("clubInscritos")) || [];
    inscritos.push(inscripcion);
    localStorage.setItem("clubInscritos", JSON.stringify(inscritos));

    formMsg.textContent = "✅ ¡Inscripción enviada con éxito!";
    formMsg.style.color = "green";
    clubForm.reset();
  });
}

// ✨ Animación al hacer scroll
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // ejecutar al inicio

// 📖 Abrir libro en el visor PDF
document.querySelectorAll('.leer-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const pdfSrc = btn.getAttribute('data-pdf');
    const pdfFrame = document.getElementById('pdfFrame');
    const lector = document.getElementById('lector');

    pdfFrame.src = pdfSrc;
    lector.style.display = 'block';
    lector.scrollIntoView({ behavior: 'smooth' });
  });
});

// ❌ Cerrar visor PDF
document.getElementById('cerrarPdf').addEventListener('click', () => {
  const lector = document.getElementById('lector');
  const pdfFrame = document.getElementById('pdfFrame');

  pdfFrame.src = "";
  lector.style.display = 'none';
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".leer-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const pdfUrl = btn.getAttribute("data-pdf");
      console.log("Cargando PDF:", pdfUrl); // <- Para depuración
      document.getElementById("pdfFrame").src = pdfUrl;
      const modal = new bootstrap.Modal(document.getElementById("pdfViewer"));
      modal.show();
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // Selecciona todos los botones "¡Leer ya!"
  const leerBtns = document.querySelectorAll(".leer-btn");
  const pdfFrame = document.getElementById("pdfFrame");
  const pdfModal = new bootstrap.Modal(document.getElementById("pdfViewer"));

  leerBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const pdfUrl = btn.getAttribute("data-pdf");
      console.log("Abriendo:", pdfUrl); // 👈 Comprueba en consola que la ruta es correcta
      pdfFrame.src = pdfUrl; // Cargar el PDF en el iframe
      pdfModal.show();       // Mostrar el modal
    });
  });
});
