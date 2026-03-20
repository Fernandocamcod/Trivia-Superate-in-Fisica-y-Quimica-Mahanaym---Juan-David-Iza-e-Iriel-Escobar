// ==================== MÚSICA CON CONTROLES ====================
// Lista de canciones (usando audios gratuitos de la biblioteca de ejemplo - URLs públicas)
const playlist = [
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
];
let currentSongIndex = 0;
let audio = new Audio(playlist[currentSongIndex]);
audio.loop = false;
let isMuted = false;

function playSong(index) {
    audio.pause();
    audio = new Audio(playlist[index % playlist.length]);
    audio.loop = false;
    if (!isMuted) {
        audio.play().catch(e => console.log("Autoplay bloqueado, interactúa con la página para reproducir música"));
    }
    audio.addEventListener('ended', function() {
        if (!isMuted) {
            currentSongIndex = (currentSongIndex + 1) % playlist.length;
            playSong(currentSongIndex);
        }
    });
}

function toggleMute() {
    isMuted = !isMuted;
    if (isMuted) {
        audio.pause();
        document.getElementById("muteBtn").innerHTML = "🔇 Activar sonido";
    } else {
        audio.play().catch(e => console.log("Error al reproducir"));
        document.getElementById("muteBtn").innerHTML = "🔊 Silenciar";
    }
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    playSong(currentSongIndex);
}

// Iniciar música después de la primera interacción del usuario (por políticas de autoplay)
document.body.addEventListener('click', function initMusic() {
    if (audio.paused && !isMuted) {
        audio.play().catch(() => {});
    }
    document.body.removeEventListener('click', initMusic);
}, { once: true });

// ==================== MAPEO DE 10 NIVELES ====================
const nivelMap = {
    "nivel1": { dificultad: "facil", edadMinBase: 6, nombre: "🌱 Nivel 1 - Principiante" },
    "nivel2": { dificultad: "facil", edadMinBase: 7, nombre: "🌿 Nivel 2 - Básico" },
    "nivel3": { dificultad: "facil", edadMinBase: 8, nombre: "📘 Nivel 3 - Elemental" },
    "nivel4": { dificultad: "medio", edadMinBase: 10, nombre: "📙 Nivel 4 - Intermedio bajo" },
    "nivel5": { dificultad: "medio", edadMinBase: 11, nombre: "⚙️ Nivel 5 - Intermedio" },
    "nivel6": { dificultad: "normal", edadMinBase: 12, nombre: "🔧 Nivel 6 - Intermedio alto" },
    "nivel7": { dificultad: "normal", edadMinBase: 13, nombre: "🔥 Nivel 7 - Avanzado" },
    "nivel8": { dificultad: "dificil", edadMinBase: 14, nombre: "💪 Nivel 8 - Experto" },
    "nivel9": { dificultad: "dificil", edadMinBase: 15, nombre: "🌟 Nivel 9 - Maestro" },
    "nivel10": { dificultad: "imposible", edadMinBase: 16, nombre: "💀 Nivel 10 - Imposible" }
};

// ==================== BASE DE DATOS DE PREGUNTAS ====================
const preguntasDB = [
    // ========== FÍSICA ==========
    // Fácil (Niveles 1-3)
    { materia: "fisica", texto: "¿Qué fuerza atrae objetos hacia la Tierra?", opciones: ["Magnetismo", "Gravedad", "Electricidad", "Fricción"], correcta: 1, dificultad: "facil", edadMin: 6, edadMax: 99 },
    { materia: "fisica", texto: "¿Qué unidad se usa para medir la velocidad?", opciones: ["Metro (m)", "Kilogramo (kg)", "Metro por segundo (m/s)", "Newton (N)"], correcta: 2, dificultad: "facil", edadMin: 6, edadMax: 99 },
    { materia: "fisica", texto: "¿Qué ocurre cuando calientas un gas en un globo?", opciones: ["Se contrae", "Explota sin más", "Se expande", "Cambia de color"], correcta: 2, dificultad: "facil", edadMin: 6, edadMax: 99 },
    { materia: "fisica", texto: "¿Qué es la inercia?", opciones: ["Fuerza de gravedad", "Resistencia al cambio de movimiento", "Aceleración constante", "Energía cinética"], correcta: 1, dificultad: "facil", edadMin: 7, edadMax: 99 },
    { materia: "fisica", texto: "¿Qué instrumento mide la temperatura?", opciones: ["Barómetro", "Termómetro", "Higrómetro", "Anemómetro"], correcta: 1, dificultad: "facil", edadMin: 6, edadMax: 99 },
    
    // Medio (Niveles 4-5)
    { materia: "fisica", texto: "Según la ley de Ohm, la corriente es igual a:", opciones: ["Voltaje × Resistencia", "Voltaje / Resistencia", "Resistencia / Voltaje", "Potencia × Voltaje"], correcta: 1, dificultad: "medio", edadMin: 10, edadMax: 99 },
    { materia: "fisica", texto: "La inercia es la tendencia de un objeto a:", opciones: ["Cambiar su velocidad siempre", "Resistir cambios en su movimiento", "Acelerar constantemente", "Caer más rápido"], correcta: 1, dificultad: "medio", edadMin: 10, edadMax: 99 },
    { materia: "fisica", texto: "¿Qué tipo de energía posee un objeto en movimiento?", opciones: ["Potencial", "Cinética", "Térmica", "Química"], correcta: 1, dificultad: "medio", edadMin: 8, edadMax: 99 },
    { materia: "fisica", texto: "¿Qué es la densidad?", opciones: ["Masa × Volumen", "Masa / Volumen", "Volumen / Masa", "Peso / Área"], correcta: 1, dificultad: "medio", edadMin: 10, edadMax: 99 },
    
    // Normal (Niveles 6-7)
    { materia: "fisica", texto: "¿Cuál es la fórmula de la segunda ley de Newton?", opciones: ["F = m × a", "E = m × c²", "P = m × g", "W = F × d"], correcta: 0, dificultad: "normal", edadMin: 12, edadMax: 99 },
    { materia: "fisica", texto: "Un objeto de 2 kg tiene energía cinética de 16 J. ¿Cuál es su velocidad?", opciones: ["2 m/s", "4 m/s", "8 m/s", "16 m/s"], correcta: 1, dificultad: "normal", edadMin: 13, edadMax: 99 },
    { materia: "fisica", texto: "El principio de Pascal se aplica en:", opciones: ["Prensa hidráulica", "Termómetro", "Barómetro", "Dinamo"], correcta: 0, dificultad: "normal", edadMin: 12, edadMax: 99 },
    { materia: "fisica", texto: "¿Qué es la energía potencial gravitatoria?", opciones: ["m × g × h", "½ × m × v²", "F × d", "P × t"], correcta: 0, dificultad: "normal", edadMin: 12, edadMax: 99 },
    
    // Difícil (Niveles 8-9)
    { materia: "fisica", texto: "En relatividad especial, el factor de Lorentz γ depende de:", opciones: ["Velocidad de la luz al cuadrado", "v²/c²", "Masa en reposo", "Energía total"], correcta: 1, dificultad: "dificil", edadMin: 14, edadMax: 99 },
    { materia: "fisica", texto: "La energía de un fotón es directamente proporcional a:", opciones: ["Longitud de onda", "Frecuencia", "Amplitud", "Velocidad de la luz"], correcta: 1, dificultad: "dificil", edadMin: 15, edadMax: 99 },
    { materia: "fisica", texto: "¿Qué ley afirma que la entropía del universo siempre aumenta?", opciones: ["Primera ley termodinámica", "Segunda ley termodinámica", "Tercera ley", "Ley de Coulomb"], correcta: 1, dificultad: "dificil", edadMin: 14, edadMax: 99 },
    { materia: "fisica", texto: "¿Qué es un agujero negro?", opciones: ["Estrella muerta", "Región con gravedad extrema", "Planeta oscuro", "Nube de gas"], correcta: 1, dificultad: "dificil", edadMin: 14, edadMax: 99 },
    
    // Imposible (Nivel 10)
    { materia: "fisica", texto: "En la ecuación de Schrödinger independiente del tiempo, ψ representa:", opciones: ["Densidad de probabilidad", "Función de onda", "Energía potencial", "Operador Hamiltoniano"], correcta: 1, dificultad: "imposible", edadMin: 16, edadMax: 99 },
    { materia: "fisica", texto: "¿Qué partícula es responsable de la interacción nuclear fuerte?", opciones: ["Fotón", "Gluón", "Bosón W", "Gravitón"], correcta: 1, dificultad: "imposible", edadMin: 17, edadMax: 99 },
    { materia: "fisica", texto: "Tensor de curvatura de Riemann aparece en:", opciones: ["Mecánica cuántica", "Relatividad general", "Termodinámica", "Electromagnetismo"], correcta: 1, dificultad: "imposible", edadMin: 17, edadMax: 99 },
    
    // ========== QUÍMICA ==========
    // Fácil (Niveles 1-3)
    { materia: "quimica", texto: "Símbolo químico del Oxígeno:", opciones: ["Ox", "O", "Om", "Og"], correcta: 1, dificultad: "facil", edadMin: 6, edadMax: 99 },
    { materia: "quimica", texto: "¿Qué partícula tiene carga negativa?", opciones: ["Protón", "Neutrón", "Electrón", "Núcleo"], correcta: 2, dificultad: "facil", edadMin: 6, edadMax: 99 },
    { materia: "quimica", texto: "El agua está formada por:", opciones: ["Hidrógeno y Oxígeno", "Hidrógeno y Carbono", "Oxígeno y Nitrógeno", "Cloro y Sodio"], correcta: 0, dificultad: "facil", edadMin: 6, edadMax: 99 },
    { materia: "quimica", texto: "¿Cuál es el símbolo del Carbono?", opciones: ["Ca", "C", "Co", "Cr"], correcta: 1, dificultad: "facil", edadMin: 6, edadMax: 99 },
    
    // Medio (Niveles 4-5)
    { materia: "quimica", texto: "¿Cuál de estos es un metal alcalino?", opciones: ["Hierro", "Sodio", "Aluminio", "Cobre"], correcta: 1, dificultad: "medio", edadMin: 10, edadMax: 99 },
    { materia: "quimica", texto: "El número atómico representa:", opciones: ["Masa atómica", "Número de protones", "Número de neutrones", "Electrones de valencia"], correcta: 1, dificultad: "medio", edadMin: 10, edadMax: 99 },
    { materia: "quimica", texto: "¿Cuál es el pH del agua pura?", opciones: ["0", "7", "14", "5"], correcta: 1, dificultad: "medio", edadMin: 9, edadMax: 99 },
    { materia: "quimica", texto: "¿Qué es una molécula?", opciones: ["Átomo aislado", "Unión de átomos", "Partícula subatómica", "Elemento químico"], correcta: 1, dificultad: "medio", edadMin: 10, edadMax: 99 },
    
    // Normal (Niveles 6-7)
    { materia: "quimica", texto: "¿Qué tipo de enlace forma el NaCl (cloruro de sodio)?", opciones: ["Covalente", "Iónico", "Metálico", "Puente de hidrógeno"], correcta: 1, dificultad: "normal", edadMin: 12, edadMax: 99 },
    { materia: "quimica", texto: "Ley de conservación de la masa fue propuesta por:", opciones: ["Dalton", "Lavoisier", "Proust", "Mendeleiev"], correcta: 1, dificultad: "normal", edadMin: 12, edadMax: 99 },
    { materia: "quimica", texto: "¿Cuál es la fórmula del ácido sulfúrico?", opciones: ["H2SO4", "H2SO3", "HNO3", "HCl"], correcta: 0, dificultad: "normal", edadMin: 13, edadMax: 99 },
    { materia: "quimica", texto: "¿Qué es la tabla periódica?", opciones: ["Lista de elementos", "Organización de elementos", "Fórmulas químicas", "Reacciones"], correcta: 1, dificultad: "normal", edadMin: 12, edadMax: 99 },
    
    // Difícil (Niveles 8-9)
    { materia: "quimica", texto: "Configuración electrónica del Hierro (Z=26) es:", opciones: ["[Ar] 4s² 3d⁶", "[Ar] 4s² 3d⁵", "[Ar] 4s¹ 3d⁷", "[Kr] 5s² 4d⁶"], correcta: 0, dificultad: "dificil", edadMin: 14, edadMax: 99 },
    { materia: "quimica", texto: "La hibridación sp³ produce geometría:", opciones: ["Lineal", "Trigonal plana", "Tetraédrica", "Bipiramidal"], correcta: 2, dificultad: "dificil", edadMin: 15, edadMax: 99 },
    { materia: "quimica", texto: "¿Qué elemento es un gas noble con mayor peso atómico?", opciones: ["Neón", "Argón", "Kriptón", "Radón"], correcta: 3, dificultad: "dificil", edadMin: 14, edadMax: 99 },
    { materia: "quimica", texto: "¿Qué es la electronegatividad?", opciones: ["Capacidad de atraer electrones", "Cantidad de protones", "Radio atómico", "Energía de ionización"], correcta: 0, dificultad: "dificil", edadMin: 14, edadMax: 99 },
    
    // Imposible (Nivel 10)
    { materia: "quimica", texto: "La regla de los 18 electrones aplica a:", opciones: ["Compuestos organometálicos", "Ácidos carboxílicos", "Aromáticos", "Alquenos"], correcta: 0, dificultad: "imposible", edadMin: 16, edadMax: 99 },
    { materia: "quimica", texto: "El número de coordinación en una red cristalina FCC es:", opciones: ["8", "6", "12", "4"], correcta: 2, dificultad: "imposible", edadMin: 16, edadMax: 99 },
    { materia: "quimica", texto: "¿Cuál de estos compuestos es un ejemplo de quiralidad?", opciones: ["2-clorobutano", "Metano", "Etanol", "Benceno"], correcta: 0, dificultad: "imposible", edadMin: 17, edadMax: 99 },
    { materia: "quimica", texto: "¿Qué es la resonancia magnética nuclear (RMN)?", opciones: ["Técnica de espectroscopia", "Reacción química", "Tipo de enlace", "Partícula subatómica"], correcta: 0, dificultad: "imposible", edadMin: 16, edadMax: 99 }
];

// ==================== VARIABLES DE ESTADO DEL JUEGO ====================
let currentQuestionsList = [];
let currentIndex = 0;
let score = 0;
let quizActive = false;
let waitingForNext = false;
let currentQuestionObj = null;

// ==================== ELEMENTOS DOM ====================
const startBtn = document.getElementById("startGameBtn");
const homeBtn = document.getElementById("homeBtn");
const quizAreaDiv = document.getElementById("quizArea");
const subjectSelect = document.getElementById("subjectSelect");
const difficultySelect = document.getElementById("difficultySelect");
const ageInput = document.getElementById("ageInput");
const questionTextSpan = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const nextBtn = document.getElementById("nextQuestionBtn");
const scoreDisplaySpan = document.getElementById("scoreDisplay");
const categoryBadge = document.getElementById("categoryBadge");
const difficultyBadge = document.getElementById("difficultyBadge");

// ==================== FUNCIONES DEL JUEGO ====================

// Función para filtrar preguntas según materia, nivel y edad
function filtrarPreguntas() {
    const materia = subjectSelect.value;
    const nivelKey = difficultySelect.value;
    const nivelInfo = nivelMap[nivelKey];
    let edad = parseInt(ageInput.value, 10);
    if (isNaN(edad)) edad = 14;
    edad = Math.min(99, Math.max(6, edad));
    
    // Verificar si la edad es suficiente para el nivel seleccionado
    if (edad < nivelInfo.edadMinBase) {
        alert(`⚠️ El nivel ${nivelInfo.nombre} requiere al menos ${nivelInfo.edadMinBase} años. Tu edad es ${edad}. Se ajustará automáticamente la dificultad.`);
    }
    
    // Filtrar preguntas por materia, dificultad y rango de edad
    let filtradas = preguntasDB.filter(p => 
        p.materia === materia && 
        p.dificultad === nivelInfo.dificultad &&
        edad >= p.edadMin && edad <= p.edadMax
    );
    
    // Si no hay preguntas para esa combinación exacta, relajar el filtro de edad
    if (filtradas.length === 0) {
        filtradas = preguntasDB.filter(p => 
            p.materia === materia && 
            p.dificultad === nivelInfo.dificultad &&
            edad >= p.edadMin
        );
    }
    
    // Si aún no hay preguntas, usar todas las de la materia y dificultad
    if (filtradas.length === 0) {
        filtradas = preguntasDB.filter(p => p.materia === materia && p.dificultad === nivelInfo.dificultad);
    }
    
    // Si aún no hay preguntas, usar todas las de la materia
    if (filtradas.length === 0) {
        filtradas = preguntasDB.filter(p => p.materia === materia);
    }
    
    // Mezclar preguntas aleatoriamente (algoritmo Fisher-Yates)
    for (let i = filtradas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [filtradas[i], filtradas[j]] = [filtradas[j], filtradas[i]];
    }
    
    // Tomar máximo 10 preguntas por partida
    return filtradas.slice(0, 10);
}

// Función para mostrar la pregunta actual
function renderCurrentQuestion() {
    if (!quizActive || currentIndex >= currentQuestionsList.length) {
        if (quizActive && currentIndex >= currentQuestionsList.length) {
            // Fin del juego
            questionTextSpan.innerText = "🎉 ¡TRIVIA COMPLETADA! 🎉";
            optionsContainer.innerHTML = `<div style="text-align:center; padding:20px;">
                <h3>✨ ¡Felicidades! ✨</h3>
                <p>Has completado todas las preguntas.</p>
                <p style="font-size: 1.5rem; margin-top: 15px;">🏆 Puntaje final: ${score}/${currentQuestionsList.length} 🏆</p>
                <p style="margin-top: 15px;">¡Eres un experto en ${subjectSelect.value === "fisica" ? "FÍSICA" : "QUÍMICA"}!</p>
                <button id="playAgainBtn" style="margin-top: 20px; background: #ffb347; border: none; padding: 10px 25px; border-radius: 40px; font-weight: bold; cursor: pointer;">🎮 Jugar de nuevo</button>
            </div>`;
            nextBtn.style.display = "none";
            scoreDisplaySpan.innerText = `🏆 Puntaje final: ${score} / ${currentQuestionsList.length}`;
            waitingForNext = false;
            quizActive = false;
            
            // Agregar evento al botón "Jugar de nuevo"
            const playAgainBtn = document.getElementById("playAgainBtn");
            if (playAgainBtn) {
                playAgainBtn.addEventListener("click", () => {
                    iniciarJuego();
                });
            }
        }
        return;
    }
    
    waitingForNext = false;
    currentQuestionObj = currentQuestionsList[currentIndex];
    questionTextSpan.innerText = currentQuestionObj.texto;
    
    // Actualizar badges
    let materiaLabel = currentQuestionObj.materia === "fisica" ? "⚡ FÍSICA" : "🧪 QUÍMICA";
    categoryBadge.innerText = materiaLabel;
    const nivelKey = difficultySelect.value;
    difficultyBadge.innerText = nivelMap[nivelKey].nombre;
    
    // Renderizar opciones
    optionsContainer.innerHTML = "";
    currentQuestionObj.opciones.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerText = `${String.fromCharCode(65+idx)}. ${opt}`;
        btn.addEventListener("click", () => handleAnswer(idx));
        optionsContainer.appendChild(btn);
    });
    
    nextBtn.style.display = "none";
    scoreDisplaySpan.innerText = `✅ Puntaje: ${score} / ${currentQuestionsList.length}`;
}

// Función para manejar la respuesta del usuario
function handleAnswer(selectedIdx) {
    if (!quizActive || waitingForNext) return;
    
    const isCorrect = (selectedIdx === currentQuestionObj.correcta);
    if (isCorrect) {
        score++;
    }
    
    // Deshabilitar todos los botones de opción y marcar correcta/incorrecta
    const allOptionsBtns = document.querySelectorAll(".option-btn");
    allOptionsBtns.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === currentQuestionObj.correcta) {
            btn.style.background = "#2c7a47";
            btn.style.borderColor = "#a3e4a3";
            btn.style.transform = "scale(1.02)";
        } else if (idx === selectedIdx && !isCorrect) {
            btn.style.background = "#a13e3e";
            btn.style.borderColor = "#ffb3b3";
        }
    });
    
    // Mostrar mensaje flotante de feedback
    const feedbackMsg = isCorrect ? "✔️ ¡Correcto! +1 punto" : `❌ Incorrecto. La respuesta correcta era: ${currentQuestionObj.opciones[currentQuestionObj.correcta]}`;
    const tempDiv = document.createElement("div");
    tempDiv.className = "feedback-toast";
    tempDiv.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: ${isCorrect ? "#2e7d32" : "#c62828"};
        padding: 12px 24px;
        border-radius: 50px;
        color: white;
        font-weight: bold;
        font-size: 1rem;
        z-index: 1000;
        backdrop-filter: blur(8px);
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        animation: fadeInUp 0.3s ease-out;
    `;
    tempDiv.innerText = feedbackMsg;
    document.body.appendChild(tempDiv);
    setTimeout(() => {
        tempDiv.style.opacity = "0";
        tempDiv.style.transition = "opacity 0.3s";
        setTimeout(() => tempDiv.remove(), 300);
    }, 2000);
    
    scoreDisplaySpan.innerText = `✅ Puntaje: ${score} / ${currentQuestionsList.length}`;
    waitingForNext = true;
    nextBtn.style.display = "block";
}

// Función para avanzar a la siguiente pregunta
function goToNextQuestion() {
    if (!quizActive || !waitingForNext) return;
    currentIndex++;
    if (currentIndex < currentQuestionsList.length) {
        renderCurrentQuestion();
    } else {
        renderCurrentQuestion(); // Esto mostrará la pantalla de finalización
    }
}

// Función para iniciar el juego
function iniciarJuego() {
    // Validar edad
    let edadVal = parseInt(ageInput.value, 10);
    if (isNaN(edadVal) || edadVal < 6) {
        edadVal = 6;
        ageInput.value = 6;
    }
    if (edadVal > 99) {
        edadVal = 99;
        ageInput.value = 99;
    }
    
    // Filtrar preguntas
    const nuevasPreguntas = filtrarPreguntas();
    if (nuevasPreguntas.length === 0) {
        alert("❌ No hay preguntas disponibles para esta combinación. Por favor, cambia el nivel o la edad.");
        return;
    }
    
    // Inicializar estado del juego
    currentQuestionsList = nuevasPreguntas;
    currentIndex = 0;
    score = 0;
    quizActive = true;
    waitingForNext = false;
    quizAreaDiv.style.display = "block";
    
    // Hacer scroll suave al área del juego
    quizAreaDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    renderCurrentQuestion();
}

// Función para ir al inicio (reiniciar)
function irAlInicio() {
    quizActive = false;
    quizAreaDiv.style.display = "none";
    currentQuestionsList = [];
    currentIndex = 0;
    score = 0;
    waitingForNext = false;
    
    // Hacer scroll al inicio de la página
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== EVENT LISTENERS ====================
startBtn.addEventListener("click", iniciarJuego);
homeBtn.addEventListener("click", irAlInicio);
nextBtn.addEventListener("click", goToNextQuestion);

// Event listeners para la música
document.getElementById("muteBtn").addEventListener("click", toggleMute);
document.getElementById("nextSongBtn").addEventListener("click", nextSong);

// Inicialmente ocultar el área de trivia
quizAreaDiv.style.display = "none";

// Mostrar mensaje de bienvenida en consola
console.log("🎮 Trivia de Física y Química cargada correctamente");
console.log("📚 10 niveles de dificultad disponibles");
console.log("🎵 Controles de música activos");