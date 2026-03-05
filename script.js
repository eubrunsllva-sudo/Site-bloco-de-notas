const textarea = document.getElementById("textoNota")
const botao = document.getElementById("btnAdicionar")
const lista = document.getElementById("listaNotas")

const usuario = localStorage.getItem("usuarioAtual")

let todasNotas = JSON.parse(localStorage.getItem("notasUsuarios")) || {}

let notas = todasNotas[usuario] || []

function salvarNotas(){

todasNotas[usuario] = notas

localStorage.setItem("notasUsuarios", JSON.stringify(todasNotas))

}

function mostrarNotas(){

lista.innerHTML=""

notas.forEach((nota,index)=>{

const div=document.createElement("div")
div.className="nota"

const texto=document.createElement("p")
texto.textContent=nota

const excluir=document.createElement("span")
excluir.textContent="X"
excluir.className="excluir"

excluir.onclick=()=>{
notas.splice(index,1)
salvarNotas()
mostrarNotas()
}

div.appendChild(texto)
div.appendChild(excluir)

lista.appendChild(div)

})

}

botao.onclick=()=>{

const texto=textarea.value.trim()

if(texto==="") return

notas.push(texto)

salvarNotas()

textarea.value=""

mostrarNotas()

}

mostrarNotas()