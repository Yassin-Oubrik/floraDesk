import { currentDate,affichermodel } from "./ui.js"
import { loadplant,afficherplants, recherchePlants } from "./plants.js"
import {statistique} from './ui.js'
import { ajouterplant,supprimerplant, modifierplant} from "./crud.js"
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
 
