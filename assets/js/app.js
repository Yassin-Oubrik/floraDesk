import { currentDate,affichermodel } from "./ui.js"
import { loadplant,afficherplants, recherchePlants } from "./plants.js"
import {statistique} from './ui.js'
import { ajouterPlant,supprimerPlant } from "./crud.js"
currentDate()
affichermodel()
try {
    const plants = await loadplant()
    afficherplants(plants)
    statistique(plants)
    recherchePlants(plants, afficherplants)
    ajouterPlant(plants, afficherplants, statistique)
    supprimerPlant(plants, afficherplants, statistique)
} catch (error) {
    console.log("Error :", error)
}
 
