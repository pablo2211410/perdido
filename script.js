const titulo = document.getElementById("titulo");
const historia = document.getElementById("historia");
const imagem = document.getElementById("imagem");
const opcoes = document.getElementById("opcoes");

function escolher(opcao) {

    if (opcao === 1) {

        titulo.textContent = "🏛️ O Templo Antigo";

        imagem.textContent = "🏛️";

        historia.textContent =
            "Você entra no templo e encontra três portas. " +
            "Uma delas possui o símbolo de uma serpente, " +
            "outra tem o desenho de um sol e a última está coberta " +
            "por antigas plantas.";

        opcoes.innerHTML = `
            <button onclick="escolher(3)">
                🐍 Porta da serpente
            </button>

            <button onclick="escolher(4)">
                ☀️ Porta do sol
            </button>
        `;

    }

    else if (opcao === 2) {

        titulo.textContent = "🌲 A Floresta Misteriosa";

        imagem.textContent = "🌿";

        historia.textContent =
            "Você decide seguir pela floresta. Depois de alguns minutos, " +
            "encontra um rio e percebe uma pequena ponte de madeira. " +
            "Do outro lado, há uma luz brilhante.";

        opcoes.innerHTML = `
            <button onclick="escolher(5)">
                🌉 Atravessar a ponte
            </button>

            <button onclick="escolher(6)">
                💡 Seguir a luz
            </button>
        `;

    }

    else if (opcao === 3) {

        titulo.textContent = "🐍 A Câmara Secreta";

        imagem.textContent = "🐍";

        historia.textContent =
            "A porta se abre lentamente. Dentro da sala existe um enorme " +
            "baú dourado. Você encontrou um dos tesouros da Cidade Perdida! " +
            "Parabéns, explorador!";

        finalizar();

    }

    else if (opcao === 4) {

        titulo.textContent = "☀️ O Grande Salão";

        imagem.textContent = "☀️";

        historia.textContent =
            "A porta do sol leva você ao coração da cidade. " +
            "No centro existe uma estátua antiga que revela a localização " +
            "de uma biblioteca perdida. Você descobriu um segredo histórico!";

        finalizar();

    }

    else if (opcao === 5) {

        titulo.textContent = "🌉 A Ponte";

        imagem.textContent = "🌊";

        historia.textContent =
            "Você atravessa a ponte com cuidado. De repente, a madeira " +
            "cede e você cai no rio. Felizmente, consegue nadar até a margem. " +
            "A aventura termina aqui, mas você sobreviveu!";

        finalizar();

    }

    else if (opcao === 6) {

        titulo.textContent = "💎 O Tesouro Perdido";

        imagem.textContent = "💎";

        historia.textContent =
            "Você segue a luz e encontra uma pequena caverna. " +
            "Dentro dela está o lendário tesouro da Cidade Perdida. " +
            "Você completou sua missão com sucesso!";

        finalizar();

    }
}

function finalizar() {

    opcoes.innerHTML = `
        <p style="
            color: #e5bd5b;
            font-weight: bold;
            font-size: 1.2rem;
        ">
            🎉 Fim desta parte da aventura!
        </p>
    `;
}

function reiniciar() {

    titulo.textContent = "O início da aventura";

    imagem.textContent = "🌳";

    historia.textContent =
        "Depois de uma longa caminhada pela floresta, " +
        "você encontra uma antiga placa de pedra. " +
        "Ela indica dois caminhos: um leva até um templo " +
        "e o outro desaparece entre as árvores.";

    opcoes.innerHTML = `
        <button onclick="escolher(1)">
            🏛️ Explorar o templo
        </button>

        <button onclick="escolher(2)">
            🌲 Seguir pela floresta
        </button>
    `;
}