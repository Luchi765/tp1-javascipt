let jugada = prompt("Vas a hacer piedra, papel o tijera? ");
let jugadas = ["piedra", "papel", "tijera"];

let eleccion_compu = Math.floor(Math.random()*3);

switch(jugada){
    case "piedra":
        switch(eleccion_compu){
            case"papel":
                console.log("perdiste");
                break;
            case"tijera":
                console.log("ganaste");
                break;
        }
    case "papel":
        switch(eleccion_compu){
            case"piedra":
                console.log("ganaste")
                break;
            case "tijera":
                console.log("perdiste");
                break;
        }
    case "tijera":
        switch(eleccion_compu){
            case"piedra":
                console.log("perdiste");
                break;
            case"papel":
                console.log("ganaste");
                break;
        }
}