import {PALAVRAS_RUINS} from ".palavraRuins"

const botaoMostraPalavra=document.querySelector('#botao-palavrachave');

botaoMostraPalavra.addEventListener('click',mostraPalavraChave);

function mostraPalavraChave(){


campoResultado.textContent=PalavrasChave.join(", "); 
}

function processaTexto(texto){
    let palavras=texto.slipt(/\p{L}+/u);
    for(let i in palavras){
    palavras[i]= palavras [i].toLowerCase();
    }

    }
palavras=tiraPalavrasRuins(palavras);
   const frequencias = contaFrequencias(palavras);
   let ordenadas= Object.keys (frequencias). sort(ordenaPalavra);
  
  function ordenaPalavra (p1,p2){
    return frequencias [p2]-frequencias [p1]
}
console.log(ordenadas)
return palavras. slice (0,10);
    
   
function contaFrequencias(palavras){
    let frequencias={};
}
    for(let i in palavras){
        frequencia [i]=0
        for (let j of palavras){
            if (i=j){
                frequencias[i]++;
    }
        }

        
    return frequencias;
}    

function tiraPalavrasRuins(palavras){
    const PALAVRAS_RUINS=new Set([ 
    ]);
    const palavrasBoas=[];
    for(let palavra of palavras){
        if(!PALAVRAS_RUINS.has(palavra) && palavra.length>2){
            palavrasBoas.push (palavra)
        }
    }



    

    
    return palavra;
}
