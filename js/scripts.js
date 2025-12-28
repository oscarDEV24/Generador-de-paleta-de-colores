let colors = [];
let locked = [];

const numColors = 5;

function randomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    
    return color;
} 

function generarPaleta() {
    for (let i = 0; i < numColors; i++) {
        if(!locked[i]) {
            colors[i] = randomColor();
        }
    }

    renderPaleta();
}

function renderPaleta() {
    const paleta = document.getElementById('paleta');
    paleta.innerHTML = '';

    colors.forEach((color, index) => {
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = color;

        colorBox.innerHTML = `
            <button class="lock-btn" onclick="toggleLock(${index})">
                ${locked[index] ? '🔒' : '🔓'}
            </button>
            <div class="color-info">
                <div class="color-code">${color}</div>
                <div class="copy-hint">Click para copiar</div>
            </div>
        `;

        colorBox.addEventListener('click', (e) => {
            if (!e.target.classList.containers('lock-btn')) {
                navigator.clipboard.writeText(color);
                alert(`Color ${color} copiado`);
            }
        });

        paleta.appendChild(colorBox);
    });
}

function toggleLock(index) {
    locked[index] = !locked[index];
    renderPaleta();
}

generarPaleta();