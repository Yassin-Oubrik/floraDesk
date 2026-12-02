export function ajouterPlant(plants, afficherplants, statistique) {
    const form = document.getElementById("plantform")
    const modal = document.getElementById("plantmodal")
    form.addEventListener("submit", (e) => {
        e.preventDefault()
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
export function supprimerPlant(plants, afficherplants, statistique) {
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