
alert ("Aceitamos apenas pix, cartão de credito e debito")


document.addEventListener("DOMContentLoaded", () => {
    let placa = localStorage.getItem("placa");
    let tempo = localStorage.getItem("tempo");
    let valor = localStorage.getItem("valor");

    console.log("DADOS:", placa, tempo, valor);

    if (!valor) {
        valor = "VALOR NÃO ENCONTRADO";
    }

    document.getElementById("info").innerHTML = `
    Placa: ${placa} <br>
    Tempo: ${tempo} minutos <br>
    Valor: ${valor}
    `;
});
function teste() {
    alert ("Em desenvolvimento");
    return; 
}