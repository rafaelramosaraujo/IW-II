function pegarDadosFormulario(event) {
  
    event.preventDefault();

    const formulario = event.target;

    const dados = Object.fromEntries(new FormData(formulario));

    console.log(dados);
    console.log(dados.nome);
    console.log(dados.lore);
    console.log(dados.idade);
    console.log(dados.classe);
    // console.log(dados.clerico);
    // console.log(dados.druida);
    // console.log(dados.paladino);
    // console.log(dados.feiticeiro);
    // console.log(dados.bruxa);
    // console.log(dados.mago);
    console.log(dados.agili);
    console.log(dados.vida);
    console.log(dados.inteli);
    console.log(dados.forca);
}

const formulario = document.getElementById("meuFormulario");

formulario.addEventListener("submit", pegarDadosFormulario);


function alterarValor(id, novoValor) {
    const elemento = document.getElementById(id);

    if (elemento) {

        elemento.value = registrar(novoValor)

    } else {
        console.log("Elemento não encontrado!");
    }
}

function registrar( novoValor){

    console.log('valor inserido')

    return novoValor;

}