console.log("===Al mejor de 3 sets===");

const jugador1 = prompt("Escriba el nombre del jugador 1");
const jugador2 = prompt("Escriba el nombre del jugador 2");

let puntojug1 = 0;
let puntojug2 = 0;

let juegosjug1 = 0;
let juegosjug2 = 0;

let setjug1 = 0;
let setjug2 = 0;

let ganador;

let tieBreak = false;

let puntosTie1 = 0;
let puntosTie2 = 0;

console.log("Jugador 1:", jugador1);
console.log("Jugador 2:", jugador2);

let partidoTerminado = false;

while (partidoTerminado === false) {

    let juegoGanado = false;
    let anotador = prompt("¿Quién anoto?")
    
    let marcadorjugar1 = 0;
    let marcadorjugar2 = 0;


    /* Sumador de puntos */

    if (tieBreak === true) {

        /* Sumar puntos del tie-break */

        if (anotador === jugador1) {

            puntosTie1 += 1;

        } else if (anotador === jugador2) {

            puntosTie2 += 1;

        } else {

            console.log("Nombre no coincide con ningún jugador. Intente de nuevo");
            continue;
        }

    } else {

        /* Sumar puntos normales */

        if (anotador === jugador1) {

            puntojug1 += 1;

        } else if (anotador === jugador2) {

            puntojug2 += 1;

        } else {

            console.log("Nombre no coincide con ningún jugador. Intente de nuevo");
            continue;
        }
    }
    
    /* Comprobar si alguno gano el juego */
    if (puntojug1 >= 4 && puntojug1 - puntojug2 >= 2) {
        juegosjug1 += 1;
        puntojug1 = 0;
        puntojug2 = 0;
        juegoGanado = true;

    } else if (puntojug2 >= 4 && puntojug2 - puntojug1 >= 2) {
        juegosjug2 += 1;
        puntojug1 = 0;
        puntojug2 = 0;
        juegoGanado = true;
    }
    
    
    
    /* Comprobar si se cumple la condición del set */
    if (juegoGanado === true) {


        // Comprobar si llegaron a 6-6
        if (juegosjug1 === 6 && juegosjug2 === 6) {
            tieBreak = true;
        }

        if (juegosjug1 >= 6 && juegosjug1 - juegosjug2 >= 2) {
            
            setjug1 += 1;
            puntojug1 = 0;
            puntojug2 = 0;
            juegosjug1 = 0;
            juegosjug2 = 0;
            
            if (setjug1 === 2) {
                ganador = jugador1;
                partidoTerminado = true
            }   

            
        } else if (juegosjug2 >= 6 && juegosjug2 - juegosjug1 >= 2) {
            
            setjug2 += 1;
            puntojug1 = 0;
            puntojug2 = 0;
            juegosjug1 = 0;
            juegosjug2 = 0;
            
            if (setjug2 === 2) {
                ganador = jugador2;
                partidoTerminado = true
            }
        }
    }


    
    /* Conversor de puntaje jugador 1*/
    if (puntojug1 >= 3 && puntojug2 >= 3 && puntojug1 === puntojug2) {

        marcadorjugar1 = "Deuce";

    } else if (puntojug1 >= 3 && puntojug1 - puntojug2 === 1) {

        marcadorjugar1 = "Ventaja";

    } else if (puntojug1 === 0) {

        marcadorjugar1 = 0;

    } else if (puntojug1 === 1) {

        marcadorjugar1 = 15;

    } else if (puntojug1 === 2) {

        marcadorjugar1 = 30;

    } else {

        marcadorjugar1 = 40;
    }
    
    
    /* Conversor de puntaje jugador 2*/
    if (puntojug1 >= 3 && puntojug2 >= 3 && puntojug1 === puntojug2) {

        marcadorjugar2 = "Deuce";

    } else if (puntojug2 >= 3 && puntojug2 - puntojug1 === 1) {

        marcadorjugar2 = "Ventaja";

    } else if (puntojug2 === 0) {

        marcadorjugar2 = 0;

    } else if (puntojug2 === 1) {

        marcadorjugar2 = 15;

    } else if (puntojug2 === 2) {

        marcadorjugar2 = 30;

    } else {

        marcadorjugar2 = 40;
    }



    // Marcador
    console.log("Marcador actual:");
    console.log(jugador1, marcadorjugar1, " puntos ", " | " , juegosjug1, " juegos", " | ", setjug1, " sets");
    console.log(jugador2, marcadorjugar2, " puntos ", " | " , juegosjug2, " juegos", " | ", setjug2, " sets");

    
}


/* Anuncia el ganador */
console.log("==== Ganador ", ganador, " ====")