const mida = 10;
let matriu = [];
let comprobados = [];
let mines = 5;
let jugado = false
let banderas = mines
let activados = 0

const contador_banderas = document.getElementById("banderas");

contador_banderas.innerText = "Banderas: " + banderas;

// Arrancada inicial
inicialitzarMatriu();
renderitzar();


function inicialitzarMatriu() {
    for (let i = 0; i < mida; i++) {
        matriu[i] = [];
        comprobados[i] = [];
        for (let j = 0; j < mida; j++) {
            matriu[i][j] = 0; // 0 = Negre / Apagat
            comprobados[i][j] = 0;
        }
    }
}

//Funció que calcularà on estan ubicades les mines
function colocarMines(x, y){

    let coordenada_x = 0
    let coordenada_y = 0
    let contador = 0

    console.log('has pulsado', x, y)

    for(let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
            if(matriu[x+i]?.[y+j] === 0){
                comprobados[x+i][y+j] = 1
            }
        }
    }

    for (let i = 0; contador < mines; i++) {
        coordenada_x = Math.trunc(Math.random() * mida);
        coordenada_y = Math.trunc(Math.random() * mida);


        if(matriu[coordenada_x][coordenada_y] === 0) {
            if(coordenada_x !== x && coordenada_y !== y) {
                if(comprobados[coordenada_x][coordenada_y] === 0) {
                    matriu[coordenada_x][coordenada_y] = "*";
                    contador++
                }
            }

        }
    }

    for(let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
            if(matriu[x+i]?.[y+j] === 0){
                comprobados[x+i][y+j] = 0
            }
        }
    }

}

function calcularNumeros(x, y){
    let bombasCerca = 0
    comprobados[x][y] = 1
    activados++
    console.log("calculado", x, y, activados)

    for(let i = -1; i <= 1; i++) {
        if(i !== 0) {
            if (matriu[x][y + i] === "*" || matriu[x][y + i] === "*f") {
                comprobados[x][y + i] = 1;
                bombasCerca++
            }
            if (matriu[x + i]?.[y] === "*" || matriu[x + i]?.[y] === "*f") {
                comprobados[x+i][y] = 1;
                bombasCerca++
            }
            if (matriu[x + i]?.[y + i] === "*" || matriu[x + i]?.[y + i] === "*f") {
                comprobados[x+i][y+i] = 1;
                bombasCerca++
            }
            if (matriu[x + i]?.[y - i] === "*" || matriu[x + i]?.[y - i] === "*f") {
                comprobados[x+i][y-i] = 1;
                bombasCerca++
            }
        }

        // console.log(x, y+i); // comprobar ---
        // matriu[x][y+i] = 3;
        // console.log('separar')
        // console.log(x+i, y)
        // matriu[x+i][y] = 3; // comprobar |
        // console.log('separar')
        // console.log(x+i, y+i)
        // matriu[x+i][y+i] = 3; // comprobar \
        // console.log('separar')
        // console.log(x-i, y-i)
        // matriu[x+i][y-i] = 3; // comprobar /

    }

    return bombasCerca;
}

function calcularCeros(x, y){
    // console.table(comprobados)
    let numerin = 0
    for(let i = -1; i <= 1; i++) {
        if(i !== 0) {
            if (comprobados[x][y + i] === 0) {
                // console.log("mirando", x, y+i)

                if(matriu[x][y + i] === "f" && comprobados[x][y + i] === 0){
                    banderas++
                }

                numerin = calcularNumeros(x, y+i);
                if(numerin === 0){
                    calcularCeros(x, y+i)

                }
                matriu[x][y + i] = numerin;
            }
            if (comprobados[x + i]?.[y] === 0) {
                // console.log("mirando", x+i, y)

                if(matriu[x + i][y] === "f" && comprobados[x + i][y] === 0){
                    banderas++
                }

                numerin = calcularNumeros(x+i, y);
                if(numerin === 0){
                    calcularCeros(x+i, y)

                }
                matriu[x+i][y] = numerin;
            }
            if (comprobados[x + i]?.[y + i] === 0) {
                // console.log("mirando", x+i, y+i)

                if(matriu[x + i][y + i] === "f" && comprobados[x + i][y + 1] === 0){
                    banderas++
                }

                numerin = calcularNumeros(x+i, y+i);
                if(numerin === 0){
                    calcularCeros(x+i, y+i)

                }
                matriu[x+i][y+i] = numerin
            }
            if (comprobados[x + i]?.[y - i] === 0) {
                // console.log("mirando", x+i, y-i)

                if(matriu[x + i][y - i] === "f" && comprobados[x + i][y - i] === 0){
                    banderas++
                }

                numerin = calcularNumeros(x+i, y-i);
                if(numerin === 0){
                    calcularCeros(x+i, y-i)

                }
                matriu[x+i][y-i] = numerin
            }
        }
    }
}

// Aquesta funció "dibuixa" els DIVs a l'HTML
function renderitzar() {
    const container = document.getElementById('grid-container');
    container.innerHTML = ""; // Esborrem l'anterior

    for (let i = 0; i < mida; i++) {
        for (let j = 0; j < mida; j++) {
            const div = document.createElement('div');
            div.classList.add('cell');

            // Si a la matriu hi ha un 1, afegim la classe 'active' (color verd)
            if (matriu[i][j] === "*") {
                div.classList.add('active4');
                // console.log("aun hay minas")
            }
            else if (matriu[i][j] === "f") {
                div.classList.add('active2');
            }
            else if (matriu[i][j] === "*f") {
                div.classList.add('active2');
            }
            else if(matriu[i][j] === 0 && comprobados[i][j] === 1) {
                div.classList.add('active3');
            }
            else if(matriu[i][j] === 0 && comprobados[i][j] === 0) {
                div.classList.add('active4');
            }

            if (matriu[i][j] !== 0 && matriu[i][j] !== "f" && matriu[i][j] !== "*f" && matriu[i][j] !== "*") {
                let p = document.createElement('p');
                p.innerText = `${matriu[i][j]}`;
                div.appendChild(p)
            }

            contador_banderas.innerHTML = "Banderas: " + banderas;


            div.addEventListener('click', function () {
                if(jugado === false){
                    jugado = true;
                    colocarMines(i, j);

                }

                if (matriu[i][j] === "*") {
                    alert("has perdido")
                    setTimeout(function () {
                        Reiniciar()
                    }, 1000)

                    // Reiniciar()
                }
                else if(matriu[i][j] !== "*f" && matriu[i][j] !== "f") {
                    comprobados[i][j] = 1;
                    let numero = calcularNumeros(i, j);
                    if(numero !== 0) {
                        matriu[i][j] = numero
                    }else{
                        calcularCeros(i, j);
                    }
                    renderitzar();
                }
            })

            div.addEventListener('contextmenu', function () {
                event.preventDefault();
                if(matriu[i][j] === "*"){
                    matriu[i][j] = "*f";
                    banderas--
                }
                else if(matriu[i][j] === "*f"){
                    matriu[i][j] = "*";
                    banderas++
                }
                else if(matriu[i][j] === "f"){
                    matriu[i][j] = 0;
                    banderas++
                }
                else if(matriu[i][j] === 0 && comprobados[i][j] === 0) {
                    matriu[i][j] = "f"
                    banderas--
                }
                contador_banderas.innerHTML = "Banderas: " + banderas;
                renderitzar()
            })

            container.appendChild(div);

        }
    }

    if(activados === (mida*mida - mines) && jugado){
        alert("has ganado")
        setTimeout(function () {
            Reiniciar()
        }, 1000);
    }

}

function Reiniciar(){
    activados = 0
    inicialitzarMatriu();

    // colocarMines();

    renderitzar();

    jugado = false
    banderas = mines
    contador_banderas.innerHTML = "Banderas: " + banderas;

    console.table(matriu)
}

Reiniciar();
