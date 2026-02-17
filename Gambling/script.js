import {initializeApp} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"

const appSettings = {
    databaseURL: "https://samulucahandsomefortune-default-rtdb.europe-west1.firebasedatabase.app/"
}

let b = document.getElementById("iniciaSessio");
let i = document.getElementById("UsuariIniciar")
b.addEventListener("click",function(){
    window.location.href = "./iniciarSesion.html?usuari="+i.value
})
