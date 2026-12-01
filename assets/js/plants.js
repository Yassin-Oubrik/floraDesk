export async function loadplant() {
    const res = await fetch("./data/plants.json")
    if (!res.ok) throw new Error(`error: ${res.status}`)
    const data = await res.json()
    return data.plants
}
export async function afficherplants(plant) {
    const plantsContainer = document.getElementById("plantscontainer")
    const plantexemple = document.querySelector("#plantexemple article")
    const emptyplant = document.getElementById("emptyplant")
    plantsContainer.innerHTML = ''
    if (plant.length === 0) {
        emptyplant.classList.remove('hidden')
        return
    }
    emptyplant.classList.add('hidden')
    plant.forEach(element => {
        const card = plantexemple.cloneNode(true)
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
        if (Number(element.quantity) <= 5) {
            badge.classList.remove("hidden")
            badge.classList.add("inline-block")
        }
        // Ajouter la carte dans le container
        plantsContainer.appendChild(card)
    })
}