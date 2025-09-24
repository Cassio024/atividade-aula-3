function desenheRect(ctx, cor, left, top, width, height) {
    ctx.fillStyle = cor;
    ctx.fillRect(left, top, width, height);
}

function desenhaCirculo(ctx, canvas, segmentos) {
    const centroX = canvas.width / 2;
    const centroY = canvas.height / 2;
    const raio = 100;

    ctx.beginPath();

    const anguloPorSegmento = (2 * Math.PI) / segmentos;

    for (let i = 0; i <= segmentos; i++) {
        const angulo = i * anguloPorSegmento;
        const x = centroX + raio * Math.cos(angulo);
        const y = centroY + raio * Math.sin(angulo);

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 3;
    ctx.stroke();
}

function gerarCorAleatoria() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

