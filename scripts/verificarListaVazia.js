const mensagemListaVazia = document.querySelector(".mensagem-lista-vazia")

function verificarListaVazia(listaDeCompras){
    const intemDaLista = listaDeCompras.querySelectorAll("li")
    if(intemDaLista.length === 0){
      mensagemListaVazia.style.display = "block"
    } else {
      mensagemListaVazia.style.display = "none"
    }

}
export default verificarListaVazia;