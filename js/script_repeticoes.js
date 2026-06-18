//ESTRUTURA DE REPETIÇÃO FOR
const divFor = document.querySelector('#div-for')

for(i = 0;i < 10; i++ ){
   console.log(i,'Dinheiro')
   divFor.innerHTML += `${i} - Dinheiro <br>`

}

//CONTADOR/ACUMULADOR
const inputNum = document.querySelector('#num')
const btnNum = document.querySelector('#btn-num')
const divContAcum = document.querySelector('#div-cont-acum')

let cont = 0
let acum = 0.0

 btnNum.addEventListener('click', (evt) =>{
    let numDigitado = Number(inputNum.value)
 
    cont ++
    acum += numDigitado

 divContAcum.innerHTML = `TOTAL DE NÚMERO DIITADO É: ${cont} <br>
 A SOMA DOS NÚMEROS É: ${acum}`

 inputNum.value = ''
} )

//CONTROLANDO FOR
const inputFrase = document.querySelector('#frase')
const inputNumRepeticao = document.querySelector('#num-repeticao')
const btnFrase = document.querySelector('#btn-frase')
const divFrase = document.querySelector('#div-frase')

btnFrase.addEventListener('click', (evt) =>{
   let numRepeti = Number(inputNumRepeticao.value)
   let frase = inputFrase.value

   for(i = 0; i < numRepeti; i++){
      divFrase.innerHTML += `${i + 1} - ${frase} <br>`
   }
})
//FOR IN
const produtos = [
   'Bicicleta',
   'Celular',
   'Camisa do Mengão',
   'Relógio',
   'Tênis Adidas'
]
const divForIn = document.querySelector('#div-forin')

for(let indice in produtos){
   divForIn.innerHTML += `${indice} - ${produtos[indice]} <br>`
}

//FOR OF
const divForOf = document.querySelector('#div-forof')

for(let elem of produtos){
   divForOf.innerHTML += `${elem} <br>`
}

//FOREACH
const divForeach = document.querySelector('#div-foreach')

produtos.forEach((elem, i)=>{
   divForeach.innerHTML += `${i + 1} - ${elem} <br>`
})

//OBJETO LITERAL
const pessoas = [
   {
       nome:'Maria Flor',
       idade:25,
       renda:8500
   },

   {
       nome:'Joerdson Souza',
       idade:75,
       renda:5000
   },

   {
       nome:'Taoca',
       idade:28,
       renda:500
   },

   {
       nome:'Chicó',
       idade:36,
       renda:100
   },

   {
       nome:'João Grilo',
       idade:32,
       renda:80
   }
]

//LISTANDO OBJETO LITERAL PELO FOR
const divListaObjFor = document.querySelector('#div-listaobj-for')

for(let i = 0; i < pessoas.length; i++){
   divListaObjFor.innerHTML += `${pessoas[i].nome}, ${pessoas[i].idade} R$ ${pessoas[i].renda.toFixed(2).replace('.', ',')} <br>`
}
































































//LISTANDO OBJETO LITERAL PELO FOR/IN
const divListaObjForIn = document.querySelector('#div-listaobj-forin')

for(let indice in pessoas){
    divListaObjForIn.innerHTML += `${indice} - ${pessoas[indice].nome}, ${pessoas[indice].idade}, R$ ${pessoas[indice].renda.toFixed(2).replace('.', ',')} <br>`
}

//LISTANDO OBJETO LITERAL PELO FOR/OF
const divListaForOf = document.querySelector('#div-listaobj-forof')

let contForOf = 0

for(let elem of pessoas){
    contForOf++

    divListaForOf.innerHTML += `${contForOf} - ${elem.nome}, ${elem.idade}, R$ ${elem.renda.toFixed(2).replace('.', ',')} <br>`
}

//LISTANDO OBJETO LITERAL PELO FOREACH
const divListaForeach = document.querySelector( '#div-lista-foreach')

pessoas.forEach((elem, i) => {
   divListaForeach.innerHTML += `${i}, ${elem.nome}, ${elem.idade}, R$ ${elem.renda.toFixed(2).replace('.', ',')} <br>`
})