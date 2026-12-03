import { currentDate,affichermodel } from "./ui.js"
import { loadplant,afficherplants, recherchePlants } from "./plants.js"
import {statistique} from './ui.js'
import { ajouterplant,supprimerplant, modifierplant} from "./crud.js"
import { validateplant } from "./validation.js"
import{metello , affichermeteo} from'./Meteo.js'
currentDate()
affichermodel()
try {
    const plants = await loadplant()
    afficherplants(plants)
    statistique(plants)
    recherchePlants(plants, afficherplants)
    ajouterplant(plants, afficherplants, statistique)
    supprimerplant(plants, afficherplants, statistique)
    modifierplant(plants, afficherplants, statistique);
} catch (error) {
    console.log("Error :", error)
}
//validation
const form = document.getElementById("plantform")

form.addEventListener("input", (e) => {
    validateplant(e.target)
})

form.addEventListener("change", (e) => {
    validateplant(e.target)
})

affichermeteo()

 
