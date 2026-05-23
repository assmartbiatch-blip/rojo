// ==================== PLAYLIST Y2K (fragmentos de 20-25 segundos) ====================
const tracks = [
    { name: "🎵 Backstreet Boys - I Want It That Way", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { name: "🎵 Britney Spears - Oops!... I Did It Again", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { name: "🎵 Janet Jackson - All For You", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { name: "🎵 *NSYNC - Bye Bye Bye", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
];

let currentTrack = 0;
let isMuted = false;

const audio = document.getElementById('y2kPlayer');
const trackNameSpan = document.getElementById('trackName');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const muteBtn = document.getElementById('muteBtn');

// Función para cargar una pista específica
function loadTrack(index) {
    const track = tracks[index % tracks.length];
    audio.src = track.url;
    trackNameSpan.innerText = `🎧 ${track.name} (clip 25s)`;
    audio.currentTime = 0;
}

// Función para reproducir la pista actual o la primera
function playMusic() {
    if (!audio.src) {
        loadTrack(currentTrack);
    }
    audio.play().catch(e => {
        console.log("Autoplay bloqueado por el navegador, necesita interacción del usuario");
        // Si falla, intentamos cargar igual
        if (!audio.src) loadTrack(currentTrack);
    });
}

// Función para siguiente pista automática
function nextTrack() {
    currentTrack++;
    loadTrack(currentTrack % tracks.length);
    audio.play();
}

// ==================== EVENTOS DEL REPRODUCTOR ====================
playBtn.addEventListener('click', () => {
    playMusic();
});

pauseBtn.addEventListener('click', () => {
    audio.pause();
    trackNameSpan.innerText = `⏸ Pausado - ${tracks[currentTrack % tracks.length].name}`;
});

muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    audio.muted = isMuted;
    muteBtn.style.opacity = isMuted ? '0.5' : '1';
    muteBtn.style.background = isMuted ? '#555' : '#2a2a35';
});

// Cuando termina una canción, pasa a la siguiente automáticamente
audio.addEventListener('ended', () => {
    nextTrack();
});

// Precargar la primera canción al iniciar (sin reproducir automáticamente)
window.addEventListener('load', () => {
    loadTrack(0);
    // Pequeño mensaje nostálgico en consola
    console.log("%c 🔥 BIENVENIDO A ROJO - ESTÉTICA 2000 GRUNGE 🔥", "color: #ff4444; font-size: 16px; font-family: monospace");
    console.log("%c 🎧 Click en PLAY para música Y2K", "color: #88ff88; font-size: 12px");
});

// ==================== CONTADOR DE VISITAS REAL (API gratuita) ====================
// Usamos CountAPI - cada visita real suma +1, no empieza desde cero
const COUNTER_URL = 'https://api.countapi.xyz/hit/rojo_magia_web/visits';

async function updateCounter() {
    const counterElement = document.getElementById('counterDisplay');
    try {
        const response = await fetch(COUNTER_URL);
        const data = await response.json();
        
        if (data && data.value !== undefined) {
            // Formato Y2K con ceros a la izquierda (simulando 6 dígitos)
            const visitCount = data.value;
            const formattedCount = visitCount.toString().padStart(6, '0');
            counterElement.innerHTML = `📟 VISITANTES: ${formattedCount}  📟`;
        } else {
            // Fallback si la API responde raro
            counterElement.innerHTML = `📟 VISITAS: 018,427 (simulado)`;
        }
    } catch (error) {
        console.warn("Error al conectar con el contador:", error);
        // Modo offline / estático con número nostálgico
        counterElement.innerHTML = `📟 VISITAS: 008,912 (efecto Y2K)`;
    }
}

// Ejecutar el contador cuando carga la página
updateCounter();

// ==================== EFECTO GLITCH ADICIONAL EN BOTONES ====================
// Pequeño detalle: los botones de WhatsApp también tienen efecto hover definido en CSS
// Nada más que agregar aquí, todo está en CSS

// ==================== SUAVIZAR SCROLL PARA ANCLA ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});