// date aujourdhuit
export function currentDate() {
    const elementdate = document.getElementById("currentDate")
    elementdate.textContent = new Date().toLocaleDateString("fr-FR", {dateStyle: "full"})
}

// ajouter un plant
export function affichermodel() {
    const btnadd = document.getElementById('addplant')
    const model = document.getElementById('plantmodal')
    const annuler = document.getElementById('cancelplantmodal')
    const x = document.getElementById('closeplantmodal')
    const form = document.getElementById('plantform')
    btnadd.addEventListener('click',()=>{
        model.showModal()
        form.reset()
        form.setAttribute("idmodifier", "")
    })
    annuler.addEventListener('click',()=>{model.close()})
    x.addEventListener('click',()=>{model.close()})
    
}

//statistique
export async function statistique(plant) {
    const references = document.getElementById("totalreferences")
    const stock = document.getElementById("totalunits")
    const value = document.getElementById("totalvalue")
    const Stockcritique = document.getElementById('Stockcritique')
    const totalstock =plant.reduce((a,b)=>{
        return a+b.quantity
    },0)
    const totalvalue =plant.reduce((a,b)=>{
        return a+b.quantity * b.price
    },0)
    const rescrit = plant.filter(e=>e.quantity<=5)
    references.textContent=plant.length
    stock.textContent=totalstock
    Stockcritique.textContent=rescrit.length
    value.textContent=`${totalvalue} DH`

}