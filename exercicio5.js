function exercicio5(ctx, canvas) {
    console.log("Executando Exercício 5: Limpar e Gerar Novamente");

    exercicio3(ctx, canvas);

    loopAnimacao = setInterval(() => {
        console.log("Limpando e gerando o padrão novamente...");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        exercicio3(ctx, canvas);
    }, 2000);
}

