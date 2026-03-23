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
            <button class="unlock-all-btn" onclick="toggleLock(${index})">
                ${locked[index] ? '🔒' : '🔓'}
            </button>
            <div class="color-info">
                <div class="color-code">${color}</div>
                <div class="copy-hint">Click para copiar</div>
            </div>
        `;

        colorBox.addEventListener('click', (e) => {
            if (!e.target.classList.contains('unlock-all-btn')) {
                navigator.clipboard.writeText(color);
                showToast(`Color ${color} copiado ✓`);
            }
        });

        paleta.appendChild(colorBox);
    });
}

document.addEventListener("Keydown", (e) => {
    if(e.code === "Space") {
        generarPaleta();
    }
});

function showToast(text) {
    const toast = document.getElementById("toast");
    toast.textContent = text;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 1500);
}

function unlockAll() {
    locked = locked.map(() => false);
    renderPaleta();
}

function toggleLock(index) {
    locked[index] = !locked[index];
    renderPaleta();
}

generarPaleta();