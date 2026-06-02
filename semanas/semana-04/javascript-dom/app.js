// semanas/semana-04/javascript-dom/app.js

// ==========================================
// 1. CONTROL INTERACTIVO DEL CONTADOR (DOM)
// ==========================================
let contador = 0;

// Capturamos los nodos del DOM necesarios
const nodoValor = document.getElementById('counter-value');
const btnIncrementar = document.getElementById('btn-incrementar');
const btnDecrementar = document.getElementById('btn-decrementar');

// Usamos funciones flecha (Arrow Functions de ES6) para manejar los eventos
btnIncrementar.addEventListener('click', () => {
    contador++;
    actualizarVista();
});

btnDecrementar.addEventListener('click', () => {
    contador--;
    actualizarVista();
});

// Función encargada de actualizar el nodo de texto del DOM
const actualizarVista = () => {
    nodoValor.textContent = contador;

    // Cambios dinámicos de color basados en lógica condicional
    if (contador > 0) {
        nodoValor.style.color = '#10b981'; // Verde esmeralda si es positivo
    } else if (contador < 0) {
        nodoValor.style.color = '#ef4444'; // Rojo si es negativo
    } else {
        nodoValor.style.color = '#f8fafc'; // Blanco slate en cero
    }
};


// ==========================================
// 2. RENDERIZADO GRÁFICO (CANVAS API)
// ==========================================
const canvas = document.getElementById('canvas-demo');
const btnDibujar = document.getElementById('btn-dibujar');

btnDibujar.addEventListener('click', () => {
    // Verificamos si el navegador soporta Canvas y obtenemos el contexto 2D
    if (canvas.getContext) {
        const ctx = canvas.getContext('2d');

        // Limpiamos el canvas antes de volver a dibujar
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Dibujamos un rectángulo con gradiente de color
        let gradiente = ctx.createLinearGradient(0, 0, 300, 0);
        gradiente.addColorStop(0, '#4f46e5');
        gradiente.addColorStop(1, '#06b6d4');

        ctx.fillStyle = gradiente;
        ctx.fillRect(20, 40, 150, 100);

        // Dibujamos un círculo decorativo (Arco geométrico)
        ctx.beginPath();
        ctx.arc(240, 90, 45, 0, Math.PI * 2, true);
        ctx.fillStyle = '#6366f1';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#f8fafc';
        ctx.stroke();

        // Inyectamos texto dentro del canvas de forma nativa
        ctx.fillStyle = '#f8fafc';
        ctx.font = '14px monospace';
        ctx.fillText("Renderizado OK", 35, 95);

        // Cambiamos sutilmente el estilo del botón como confirmación
        btnDibujar.textContent = "¡Estructura Gráfica Pintada con Éxito!";
        btnDibujar.style.backgroundColor = '#10b981';
    }
});