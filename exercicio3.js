function exercicio3(ctx, canvas) {
    const colunas = 10;
    const linhas = 10;
    const tamanhoCelula = canvas.width / colunas;
    const numeroDeElementos = 50;

    for (let i = 0; i < numeroDeElementos; i++) {
        const coluna = Math.floor(Math.random() * colunas);
        const linha = Math.floor(Math.random() * linhas);

        const x = coluna * tamanhoCelula;
        const y = linha * tamanhoCelula;

        const corAleatoria = gerarCorAleatoria();

        desenheRect(ctx, corAleatoria, x, y, tamanhoCelula, tamanhoCelula);
    }
}

