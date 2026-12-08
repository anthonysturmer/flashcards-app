let flashcards = [];
let indice = 0;
let virado = false;


const palavra = document.getElementById("palavra");
const idioma = document.getElementById("idioma");
const flashcard = document.getElementById("flashcard");
const anterior = document.getElementById("anterior");
const proximo = document.getElementById("proximo")
const indice_p = document.getElementById("indice");
const flashcards_total_p = document.getElementById("flashcard-total")

async function carregarFlashcards() {

    try {

        flashcards = (await axios.get("./flashcards.json")).data.flashcards;
        atualizarCard();

    } catch (erro) {

        console.log(erro)
    }
    
}


function atualizarCard() {

    if (virado) {

        palavra.textContent = flashcards[indice].portugues;
        idioma.textContent = "Português";

    } else {

        palavra.textContent = flashcards[indice].frances;
        idioma.textContent = "Francês"; 

    }

    if (indice === 0) {

        anterior.disabled = true;

    } else {

        anterior.disabled = false;

    }

    if ((flashcards.length - 1) === indice) {

        proximo.disabled = true;

    } else {

        proximo.disabled = false;

    }

    indice_p.textContent = indice + 1
    flashcards_total_p.textContent = flashcards.length
}

flashcard.addEventListener("click", () => {

    virado = !virado;
    atualizarCard()

})

proximo.addEventListener("click", () => {

    if (indice < flashcards.length - 1) {
        indice++;
        virado = false;
        atualizarCard()
    }

})

anterior.addEventListener("click", () => {
    if (indice > 0) {
        indice--;
        virado = false;
        atualizarCard()
    }
})



carregarFlashcards();


if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register("./service-worker.js");
}

var pedidoInstalacao;

window.addEventListener('beforeinstallprompt', function(installPrompt) {
    if(installPrompt){
        document.getElementById("install-app-button").classList.add('show')
        pedidoInstalacao = installPrompt
    }
});

function installApp() {
    pedidoInstalacao.prompt();
}