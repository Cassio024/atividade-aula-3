class AnimacaoPixel {
    constructor(ctx, canvas, velocidadeMs = 50, cor = 'random', colunas = 10) {
        this.ctx = ctx;
        this.canvas = canvas;
        this.velocidadeMs = velocidadeMs;
        this.cor = cor;
        this.colunas = colunas;
        this.tamanhoCelula = canvas.width / colunas;
        this.loopAnimacao = null;
    }

    desenhaPixel() {
        const coluna = Math.floor(Math.random() * this.colunas);
        const linha = Math.floor(Math.random() * this.colunas);

        const x = coluna * this.tamanhoCelula;
        const y = linha * this.tamanhoCelula;

        const corUsada = (this.cor === 'random') ? gerarCorAleatoria() : this.cor;

        desenheRect(this.ctx, corUsada, x, y, this.tamanhoCelula, this.tamanhoCelula);
    }

    iniciar() {
        this.parar(); 
        this.loopAnimacao = setInterval(() => this.desenhaPixel(), this.velocidadeMs);
    }

    parar() {
        if (this.loopAnimacao) {
            clearInterval(this.loopAnimacao);
            this.loopAnimacao = null;
        }
    }
}

function exercicio4(ctx, canvas) {
    const animacao = new AnimacaoPixel(ctx, canvas, 20, 'lime', 50); 
    
    window.loopAnimacao = animacao; 
    
    animacao.iniciar();
}