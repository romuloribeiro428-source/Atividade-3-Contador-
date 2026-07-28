/*Elaborar um programa que faça a contagem de apartir de uma numero inicial
e final que serão informados pelo usario coloque tambem a opção do 'passo'
onde o usario pode escolher se a contagem será feita pulando numeros ou não
o programa deve emitir janelas de erro casso alguns dos parametros não sejam apresetandos
e se um dele for o passo o sistema deve automaticamente considerar como 1, tambem considere contagem regressiva */
function contar(){
    let inicio = document.getElementById('ini').value
    let fim = document.getElementById('fim').value
    let passo = Number(document.getElementById('pass').value)
    let texto = document.getElementById('textcont')
    let contagem = document.getElementById('contagem')
    if(inicio == '' || fim == ''){
        window.alert('[ERRO] Falta de informações')
        return // para parar a execução após o erro
    }
    if(passo <= 0){
        window.alert('Valor invalido considerando PASSO 1')
        passo = 1
    }
    // só para converter
    inicio = Number(inicio)
    fim = Number(fim)
    passo = Number(passo)
    
    //Limpa a contagem anterior
    contagem.innerHTML = ''

    if(inicio <= fim){
        for(let i = inicio; i <= fim ; i += passo){
            texto.innerHTML = "Contando:"
            contagem.innerHTML += `${i} 👉 `
        }
        //Contagem crescente
        contagem.innerHTML += `🏁`
    }else{
        //Contagem regressiva
        for(let i = inicio; i >= fim; i -= passo){
            texto.innerHTML = "Contando:"
            contagem.innerHTML += `${i} 👉 `
        }
        contagem.innerHTML += `🏁`
    }
}