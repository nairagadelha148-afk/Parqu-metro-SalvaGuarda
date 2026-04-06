
let placas = []; // armazena as placas que foram digitas

function adicionar() {
    let input = document.getElementById("placa");//adiciona a placa do veiculo
    let placa = input.value;
    console.log(input.value); // quando não tem nada digitado
    localStorage.setItem("placa", placa);


    if (!placa) {
        alert("Digite uma placa!");
        return;
    }

    let jaExiste = placas.find(c => c.placa === placa && !c.saida); // se a placa foi adicionada novamente aparece o erro ainda não saiu
    if (jaExiste) {
        alert(`A placa ${placa} já foi registrada e ainda não saiu!`);
        return;
    }

    let entrada = Date.now(); // horas que validou
    let veiculonovo = new carro(entrada, null, null, placa);
    placas.push(veiculonovo); // subir o veiculo no sistema
    
    document.getElementById("mensagem").innerText = `PLACA ${placa} SALVA COM SUCESSO!`;
    // ${placa} pega o valor digitado e mostra na tela
    localStorage.setItem("entrada", entrada); // salva depois

}

class carro {
    constructor(entrada, saida, total, placa) {
        this.entrada = entrada;
        this.saida = saida;
        this.total = total;
        this.placa = placa;


    }

}

function home() {
    let input = document.getElementById("placa");
    let placa = localStorage.getItem("placa");

    // pega entrada do localStorage
    let entrada = localStorage.getItem("entrada");

    if (!entrada) {
        alert("Você precisa clicar em 'Estou chegando' primeiro!");
        return;
    }

    entrada = Number(entrada);

    let saida = Date.now();
    let tempo = (saida - entrada) / (1000 * 60);

    let valorTexto;

    if (tempo <= 30) {
        valorTexto = "o valor a pagar é 1 real";
    } else if (tempo <= 60) {
        valorTexto = "o valor a pagar é 1,75";
    } else {
        valorTexto = "o valor a pagar é 3,00 reais";
    }
    console.log("VALOR:", valorTexto);
    

    localStorage.setItem("placa", placa);
    localStorage.setItem("tempo", tempo.toFixed(1));
    localStorage.setItem("valor", valorTexto);






    // VAI PARA OUTRA PÁGINA
   setTimeout(() => {
    window.location.href = "pagamento.html";
}, 200)
}

const button = document.querySelector("div button");
const modal = document.querySelector("dialog");
const buttonFechar = document.querySelector("dialog button");
function Abrir() {
    modal.showModal()

}

function buttonClose() {
    modal.close()
}













// cliente precisa informar o valor
// precisa incluir a subtração
// precisa mostrar na tela já com o calculo feito
// colocar um input para incluir o valor devolvido
// fazer o js subtrair e informar é basicamente isso que preciso
// hora que ficou parada
// informar a placa
// depois informa o total de horas que ficou parada
// valor a pagar
// troco ou não
// incluir a tabela de preço 