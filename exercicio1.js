
function exercicio1(ctx, canvas) {
    const numeroDeQuadros = 50;
    for (let i = 0; i < numeroDeQuadros; i++) {
        const corAleatoria = gerarCorAleatoria();
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const largura = Math.random() * 100 + 10;
        const altura = Math.random() * 100 + 10;

        desenheRect(ctx, corAleatoria, x, y, largura, altura);
    }
}