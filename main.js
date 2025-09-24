window.onload = main;

var ctx;
var canvas;
var loopAnimacao;

function main() {
    canvas = document.getElementById('meucanvas');
    ctx = canvas.getContext('2d');
    if (!ctx) {
        alert("Não foi possível obter o contexto 2D do canvas.");
        return;
    }

    function prepararExercicio() {
        if (loopAnimacao) {
            if (typeof loopAnimacao.parar === 'function') {
                loopAnimacao.parar();
            } else {
                clearInterval(loopAnimacao);
            }
            loopAnimacao = null;
        }
        
        if (typeof desabilitarTodasInteracoes === 'function') {
            desabilitarTodasInteracoes(canvas);
        }
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    document.getElementById('btnEx1').addEventListener('click', () => {
        prepararExercicio();
        exercicio1(ctx, canvas);
    });

    document.getElementById('btnEx2').addEventListener('click', () => {
        prepararExercicio();
        exercicio2(ctx, canvas);
    });

    document.getElementById('btnEx3').addEventListener('click', () => {
        prepararExercicio();
        exercicio3(ctx, canvas);
    });

    document.getElementById('btnEx4').addEventListener('click', () => {
        prepararExercicio();
        exercicio4(ctx, canvas);
    });
    
    document.getElementById('btnEx5').addEventListener('click', () => {
        prepararExercicio();
        exercicio5(ctx, canvas);
    });

    document.getElementById('btnEx6').addEventListener('click', () => {
        prepararExercicio();
        exercicio6(ctx, canvas);
    });

    document.getElementById('btnLimpar').addEventListener('click', () => {
        prepararExercicio();
    });

    const btnContador = document.getElementById('btnEx7_Contador') || document.getElementById('btnEx7');
    if (btnContador) {
        btnContador.addEventListener('click', () => {
            prepararExercicio();
            if (typeof habilitarContador === 'function') {
                habilitarContador(ctx, canvas);
            }
        });
    }

    const btnDesenho = document.getElementById('btnEx8_Desenho');
    if (btnDesenho) {
        btnDesenho.addEventListener('click', () => {
            prepararExercicio();
            if (typeof habilitarDesenhoLivre === 'function') {
                habilitarDesenhoLivre(ctx, canvas);
            }
        });
    }

    const btnRGB = document.getElementById('btnEx9_RGB');
    if (btnRGB) {
        btnRGB.addEventListener('click', () => {
            prepararExercicio();
            if (typeof habilitarControleRGB === 'function') {
                habilitarControleRGB(ctx, canvas);
            }
        });
    }
}