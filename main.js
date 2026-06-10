// REFERENCIA PARA O CAMPO DE TELA (DISPLAY)


const tela = document.getElementById("tela")

function adicionarValor(valor){
    tela.value += valor
}

//LIMPAR A TELA 

function limparTela(){
    tela.value = "" 
}

// APAGA O ULTIMO CARACTERE DA TEL

function apagarUltimo(){
    tela.value = tela.value.slice(0,-1)
}

//CLCULAR RSULTADO

function calcularResultado(){
    try{  
        tela.value = eval(tela.value)
    }
    catch(erro){
        tela.value = "❌❌ Erro ❌❌"
    }
}


//evento
//PERMITE EXECUTAR UM CÓDIGO QUANDO UM EVENTO / ALGO ACONTECE
// TECLADO - 


document.addEventListener("keydown" , function
    (evento){
        // evento.key guarda a tecla que foi pressionada
        const tecla = evento.key
        if("0123456789/*-+.".includes(tecla)){
            adicionarValor(tecla)
        }

        if(tecla === "Enter" || tecla === "="){
            calcularResultado()
        }

        if(tecla === "Backspace"){
            apagarUltimo()
        }

        if(tecla === "Escape"){
            limparTela()
        }
})