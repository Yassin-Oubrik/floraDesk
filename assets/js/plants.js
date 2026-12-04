//fetch
export async function loadplant() {
    const res = await fetch("./data/plants.json")
    if (!res.ok) throw new Error(`error: ${res.status}`)
    const data = await res.json()
    return data.plants
}

//affichage
export async function afficherplants(plant) {
    const plantsContainer = document.getElementById("plantscontainer")
    const plantexemple = document.querySelector("#plantexemple article")
    const emptyplant = document.getElementById("emptyplant")
    plantsContainer.innerHTML =''
    if (plant.length === 0) {
        emptyplant.classList.remove('hidden')
        return
    }
    emptyplant.classList.add('hidden')
    plant.forEach(element => {
        const card = plantexemple.cloneNode(true)
        card.dataset.id = element.id
        const img = card.querySelector("img")
        img.src = element.image
        img.alt = element.name
        card.querySelector('[data-name="name"]').textContent = element.name
        card.querySelector('[data-scientificname="scientificname"]').textContent = element.scientificName
        card.querySelector('[data-category="category"]').textContent = element.category
        card.querySelector('[data-exposition="exposition"]').textContent = element.exposition
        card.querySelector('[data-quantity="quantity"]').textContent = element.quantity
        card.querySelector('[data-price="price"]').textContent = element.price
        const badge = card.querySelector('[data-badge="badge"]');
                badge.classList.remove('hidden')
        badge.classList.add('invisible')
        if (Number(element.quantity) <= 5) {
            badge.classList.remove("invisible")
            badge.classList.add("block")
        }
        // Ajouter la carte dans le container
        plantsContainer.appendChild(card)
    })
}
//search filter
 export function recherchePlants(plants, afficherplants) {
    const searchInput = document.getElementById("searchplant")
    const categoryFilter = document.getElementById("categoryFilter")
    const sortSelect = document.getElementById("sortPlants")
    function sortPlants(plants, sort) {
    const result = [...plants]
    switch (sort) {
        case "name-asc":
            result.sort((a, b) => a.name.localeCompare(b.name))
            break
        case "name-desc":
            result.sort((a, b) => b.name.localeCompare(a.name))
            break
        case "price-asc":
            result.sort((a, b) => a.price - b.price)
            break
        case "price-desc":
            result.sort((a, b) => b.price - a.price)
            break
        case "quantity-asc":
            result.sort((a, b) => a.quantity - b.quantity)
            break
        case "quantity-desc":
            result.sort((a, b) => b.quantity - a.quantity)
            break
    }
    return result
}
    function filter() {
        const search = searchInput.value.toLowerCase().trim()
        const category = categoryFilter.value
        const res = plants.filter(e =>
            (e.name.toLowerCase().includes(search) || e.scientificName.toLowerCase().includes(search))
             &&
            (category === "all" || e.category === category )
        )
         const sorted = sortPlants(res, sortSelect.value)
        afficherplants(sorted)
    }

    searchInput.addEventListener("input", filter)
    categoryFilter.addEventListener("change", filter)
    sortSelect.addEventListener("change", filter)

}

