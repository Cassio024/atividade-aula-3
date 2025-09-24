function exercicio6(ctx, canvas) {
    console.log("Executando Exercício 6: Preenchimento de canvas");
    const tamanhoCelula = 20;

    for (let y = 0; y < canvas.height; y += tamanhoCelula) {
        for (let x = 0; x < canvas.width; x += tamanhoCelula) {
            const cor = gerarCorAleatoria();
            desenheRect(ctx, cor, x, y, tamanhoCelula, tamanhoCelula);
        }
    }
}

