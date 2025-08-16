let numeroSecreto=0;
let intento=0;
let listaNumeroSorteados=[];
let numeroMaximo=10;


function asignarTextoElemento(elemento,texto){
    let elementoHTLM = document.querySelector(elemento);
    elementoHTLM.innerHTML=texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if(numeroDeUsuario=== numeroSecreto){
        asignarTextoElemento('p',`Acertaste el número en ${intento} ${ ( intento === 1) ?'vez': 'veces'}`);
        
        document.getElementById('reiniciar').removeAttribute('disabled');
    
    }else{
        //El usuario no acerto
            if (numeroDeUsuario>numeroSecreto){
                asignarTextoElemento('p','El número es secreto es menor');
            } else{
                asignarTextoElemento('p','El número secreto es mayor');
            }
            intento++;
            limpiarCaja();
        }
        return;      
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value='';
}

function generarNumeroSecreto() {
    let numeroGenerado= Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumeroSorteados);


    if(listaNumeroSorteados.length===numeroMaximo){
            asignarTextoElemento('p','Ya se sortearon todos los numeros posible');

    }else{
        if (listaNumeroSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();

        }else{
            listaNumeroSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
   }
}

function condicionesIniciales(){
    //Hoisting llamar a la funcion asignarTexxti=oElemento puedes ponerlo en cualquier lugar
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto=generarNumeroSecreto();
    intento=1;
    console.log(numeroSecreto);
}


function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    // indicar mensaje de intervalo de numero


    // generar numero aleatorio
    // deshabilitar el boton de nuevo juego
    //inicializar el numero de intentos
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disable','true');

}

condicionesIniciales();
//todos los arreglos empiecen en 0
//el tamano de la ultima posicion es [numerosortedos.lentgth-1];
//lo importante de saber el final, es verificar la existenciasaber
//que estamos traajndo bien

//