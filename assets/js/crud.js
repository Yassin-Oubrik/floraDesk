import { validateplant } from "./validation.js";
export function ajouterplant(plants, afficherplants, statistique) {
    const form = document.getElementById("plantform")
    const modal = document.getElementById("plantmodal")
    form.addEventListener("submit", (e) => {
        e.preventDefault()
        if (!validateplant()) return
        if (form.getAttribute("idmodifier")) return
        const lastplant = plants.at(-1)
        const newid = lastplant ? Number(lastplant.id.slice(4)) + 1 : 1
        const newplant = {
            id: `plt-${newid}`,
            name: document.getElementById("plantname").value.trim(),
            scientificName: document.getElementById("scientificnamemodel").value.trim(),
            category: document.getElementById("plantcategory").value,
            exposition: document.getElementById("plantexposure").value,
            quantity: Number(document.getElementById("plantquantity").value),
            price: Number(document.getElementById("plantprice").value),
            image: document.getElementById("plantimage").value.trim()
        }
        plants.push(newplant)
        afficherplants(plants)
        statistique(plants)
        form.reset()
        modal.close()
    })
}

//delete 
export function supprimerplant(plants, afficherplants, statistique) {
    const plantsContainer = document.getElementById("plantscontainer")
    plantsContainer.addEventListener("click", (e) => {
        const btn = e.target.closest('[data-action="delete"]')
        if (!btn) return
        const card = btn.closest("article")
        const id = card.dataset.id
        if (confirm("Voulez vous  supprimer cette plante ?")) {
            const index = plants.findIndex(p => String(p.id) === id)
            if (index === -1) return
            plants.splice(index, 1)
            afficherplants(plants)
            statistique(plants)
        }
    })
}

export function modifierplant(plants, afficherplants, statistique){
    const plantsContainer = document.getElementById("plantscontainer")
    const form = document.getElementById("plantform")
    const modal = document.getElementById("plantmodal")
    document.getElementById('ajouterplantbtn').textContent='enrégestré'
        // Afficher les informations
    plantsContainer.addEventListener("click", (e) => {
        const btn = e.target.closest('[data-edit="edit"]')
        if (!btn) return
        const card = btn.closest("article")
        const id = card.dataset.id
        const plant = plants.find(p => p.id === id)
        form.setAttribute("idmodifier", id)
        document.getElementById("plantname").value = plant.name
        document.getElementById("scientificnamemodel").value = plant.scientificName
        document.getElementById("plantcategory").value = plant.category
        document.getElementById("plantexposure").value = plant.exposition
        document.getElementById("plantquantity").value = plant.quantity
        document.getElementById("plantprice").value = plant.price
        document.getElementById("plantimage").value = plant.image
        validateplant()
        modal.showModal()
       
    })
        // Modifier la plante
    form.addEventListener("submit", (e) => {
        const id = form.getAttribute("idmodifier")
        e.preventDefault()
        if (!validateplant()) return
        const plant = plants.find(p => p.id === id)
        if (!plant) return
        plant.name = document.getElementById("plantname").value.trim()
        plant.scientificName = document.getElementById("scientificnamemodel").value.trim()
        plant.category = document.getElementById("plantcategory").value
        plant.exposition = document.getElementById("plantexposure").value
        plant.quantity = Number(document.getElementById("plantquantity").value)
        plant.price = Number(document.getElementById("plantprice").value)
        plant.image = document.getElementById("plantimage").value.trim()
        afficherplants(plants)
        statistique(plants)
        form.reset()
        form.setAttribute("idmodifier", "")
        modal.close()
    })
}