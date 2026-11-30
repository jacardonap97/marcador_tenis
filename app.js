console.log("=== Al mejor de 3 sets ===");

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
    let anotador = prompt("¿Quién anotó?");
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

    /* Comprobar si alguno ganó el juego normal */
    if (tieBreak === false) {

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
    }

    /* Activar el tie-break cuando llegan a 6-6 */
    if (juegosjug1 === 6 && juegosjug2 === 6) {
        tieBreak = true;
        console.log("¡Comienza el tie-break!");
    }

    /* Comprobar si alguien ganó el tie-break */
    if (tieBreak === true) {

        if (puntosTie1 >= 7 && puntosTie1 - puntosTie2 >= 2) {
            setjug1 += 1;

            tieBreak = false;
            puntosTie1 = 0;
            puntosTie2 = 0;
            juegosjug1 = 0;
            juegosjug2 = 0;

            console.log(jugador1, "ganó el set mediante tie-break");

            if (setjug1 === 2) {
                ganador = jugador1;
                partidoTerminado = true;
            }

        } else if (puntosTie2 >= 7 && puntosTie2 - puntosTie1 >= 2) {
            setjug2 += 1;

            tieBreak = false;
            puntosTie1 = 0;
            puntosTie2 = 0;
            juegosjug1 = 0;
            juegosjug2 = 0;

            console.log(jugador2, "ganó el set mediante tie-break");

            if (setjug2 === 2) {
                ganador = jugador2;
                partidoTerminado = true;
            }
        }
    }

    /* Comprobar si se cumple la condición del set normal */
    if (juegoGanado === true && tieBreak === false) {

        if (juegosjug1 >= 6 && juegosjug1 - juegosjug2 >= 2) {
            setjug1 += 1;

            puntojug1 = 0;
            puntojug2 = 0;
            juegosjug1 = 0;
            juegosjug2 = 0;

            if (setjug1 === 2) {
                ganador = jugador1;
                partidoTerminado = true;
            }

        } else if (juegosjug2 >= 6 && juegosjug2 - juegosjug1 >= 2) {
            setjug2 += 1;

            puntojug1 = 0;
            puntojug2 = 0;
            juegosjug1 = 0;
            juegosjug2 = 0;

            if (setjug2 === 2) {
                ganador = jugador2;
                partidoTerminado = true;
            }
        }
    }

    // Si un jugador ya ganó los 2 sets, termina el while
    if (partidoTerminado === true) {
       break;
    }


    /* Conversores de puntos normales: Deuce y Ventaja */
    if (tieBreak === false) {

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

    } else {

        /* Se muestran puntos numéricos durante el tie-break*/
        marcadorjugar1 = puntosTie1;
        marcadorjugar2 = puntosTie2;
    }

    /* Mostrar marcador actual */
    console.log("-------------------------");
    console.log(jugador1, ":", marcadorjugar1, "puntos");
    console.log(jugador2, ":", marcadorjugar2, "puntos");
    console.log("Juegos:", juegosjug1, "-", juegosjug2);
    console.log("Sets:", setjug1, "-", setjug2);

}

/* Mostrar ganador del partido */
console.log("-------------------------");
console.log("¡El ganador del partido es:", ganador, "!");