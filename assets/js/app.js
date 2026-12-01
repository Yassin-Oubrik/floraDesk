import { currentDate,affichermodel } from "./ui.js"
import { loadplant,afficherplants } from "./plants.js"
import {statistique} from './ui.js'
currentDate()
affichermodel()
try {
    afficherplants(await loadplant())
    statistique(await loadplant())
} catch (error) {
    console.log("Error :", error);
}
