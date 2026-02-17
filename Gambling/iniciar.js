import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase, onValue, ref  } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"

const appSettings = {
    databaseURL: "https://samulucahandsomefortune-default-rtdb.europe-west1.firebasedatabase.app/"
}

const app = initializeApp(appSettings)
const database = getDatabase(app)
const UsuariRef = ref(database, "Usuaris")

let contenidor = document.getElementById("mongo");

function borrarPantalla(){
    contenidor.innerHTML = ""
}

function addElement(e) {
if(e[1].Usuari == "InputUsuari.value"){
    console.log(e[1])

    let nom = document.createElement("h1");
    nom.innerHTML = e[1].Usuari;
    console.log(e[1].Usuari)
    contenidor.append(nom)
    let imatge = document.createElement("img");
    imatge.src = e[1].Url
    contenidor.append(imatge)
    let saldo = document.createElement("p")
    saldo.innerHTML = e[1].Saldo;
    contenidor.append(saldo)
}
}

onValue(UsuariRef, function (snapshot) {
    borrarPantalla();
    if (snapshot.exists()) {
        let resultats = Object.entries(snapshot.val())

        for (let i = 0; i < resultats.length; i++) {
            addElement(resultats[i])
        }
    }
})