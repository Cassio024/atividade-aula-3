var contadorCliques = 0;
let isDrawing = false; 

function desabilitarTodasInteracoes(canvas) {
    if (canvas.currentListener) {
        canvas.removeEventListener(canvas.currentListener.type, canvas.currentListener.func);
        canvas.currentListener = null;
    }

    if (canvas.currentListeners) {
        canvas.currentListeners.forEach(l => canvas.removeEventListener(l.type, l.func));
        canvas.currentListeners = null;
    }

    const rInput = document.getElementById('rangeR');
    const gInput = document.getElementById('rangeG');
    const bInput = document.getElementById('rangeB');

    if (canvas.rgbListeners) {
         canvas.rgbListeners.forEach(l => {
             l.elem.removeEventListener(l.type, l.func);
         });
         canvas.rgbListeners = null;
    }
}

function contarEConsolar(event, ctx, canvas) {
    contadorCliques++;
    
    
    ctx.clearRect(10, 10, canvas.width - 20, 40); 
    
    ctx.font = '24px Arial';
    ctx.fillStyle = 'red';
    
    const texto = `Você clicou ${contadorCliques} vezes.`;
    
    ctx.fillText(texto, 20, 30);
}



function habilitarContador(ctx, canvas) {
    contadorCliques = 0; 
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    
    ctx.font = '24px Arial';
    ctx.fillStyle = 'gray';
    ctx.fillText(`Você clicou ${contadorCliques} vezes. Clique para iniciar.`, 20, 30);

    const listener = (event) => contarEConsolar(event, ctx, canvas);

    desabilitarTodasInteracoes(canvas); 

    canvas.addEventListener('click', listener);
    canvas.currentListener = { type: 'click', func: listener };
    
    
}

function habilitarControleRGB(ctx, canvas) {
    const rInput = document.getElementById('rangeR');
    const gInput = document.getElementById('rangeG');
    const bInput = document.getElementById('rangeB');

    desabilitarTodasInteracoes(canvas);

    const retLargura = 180;
    const retAltura = 180;
    const retX = (canvas.width / 2) - (retLargura / 2);
    const retY = (canvas.height / 2) - (retAltura / 2);

    function desenharRetanguloRGB() {
        const r = rInput.value;
        const g = gInput.value;
        const b = bInput.value;
        const cor = `rgb(${r}, ${g}, ${b})`;

        ctx.clearRect(retX - 1, retY - 1, retLargura + 2, retAltura + 2);

        
        desenheRect(ctx, cor, retX, retY, retLargura, retAltura);
    }

    rInput.addEventListener('input', desenharRetanguloRGB);
    gInput.addEventListener('input', desenharRetanguloRGB);
    bInput.addEventListener('input', desenharRetanguloRGB);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    desenharRetanguloRGB();

    canvas.rgbListeners = [
        { elem: rInput, type: 'input', func: desenharRetanguloRGB },
        { elem: gInput, type: 'input', func: desenharRetanguloRGB },
        { elem: bInput, type: 'input', func: desenharRetanguloRGB }
    ];
}

function desenhar(e, ctx) {
    if (!isDrawing) return; 
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
}

function iniciarDesenho(e, ctx) {
    isDrawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
}

function pararDesenho() {
    isDrawing = false;
}

function habilitarDesenhoLivre(ctx, canvas) {
    desabilitarTodasInteracoes(canvas);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const iniciar = (e) => iniciarDesenho(e, ctx);
    const mover = (e) => desenhar(e, ctx);

    canvas.addEventListener('mousedown', iniciar);
    canvas.addEventListener('mousemove', mover);
    canvas.addEventListener('mouseup', pararDesenho);
    canvas.addEventListener('mouseout', pararDesenho);

    canvas.currentListeners = [
        { type: 'mousedown', func: iniciar },
        { type: 'mousemove', func: mover },
        { type: 'mouseup', func: pararDesenho },
        { type: 'mouseout', func: pararDesenho }
    ];
}