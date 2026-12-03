export function validateplant(input = null) {
    const name = document.getElementById("plantname").value.trim()
    const scientificName = document.getElementById("scientificnamemodel").value.trim()
    const category = document.getElementById("plantcategory").value
    const exposition = document.getElementById("plantexposure").value
    const quantity = document.getElementById("plantquantity").value.trim()
    const price = document.getElementById("plantprice").value.trim()
    const image = document.getElementById("plantimage").value.trim()

    const regexn = /^[\p{L}\p{M} ]{2,}$/u
    const regexquantity = /^[0-9]+$/
    const regexprice = /^\d+(\.\d+)?$/
    const regeximage = /^https?:\/\/\S+$/
    
    let valid = true

    const errorName = document.getElementById("error-name")
    const errorScientific = document.getElementById("error-scientific")
    const errorCategory = document.getElementById("error-category")
    const errorExposition = document.getElementById("error-exposition")
    const errorQuantity = document.getElementById("error-quantity")
    const errorPrice = document.getElementById("error-price")
    const errorImage = document.getElementById("error-image")

    const errors = [
        [errorName, !regexn.test(name), "Nom invalide"],
        [errorScientific, !regexn.test(scientificName), "Nom scientifique invalide"],
        [errorCategory, category === "", "Catégorie obligatoire"],
        [errorExposition, exposition === "", "Exposition obligatoire"],
        [errorQuantity, !regexquantity.test(quantity), "Quantité invalide"],
        [errorPrice, !regexprice.test(price) || Number(price) <= 0, "Prix invalide"],
        [errorImage, image !== "" && !regeximage.test(image), "URL image invalide"]
    ]

errors.forEach(([error, virifier, message]) => {
    if (input && error.previousElementSibling !== input) return
    if (virifier) {
        error.textContent = message
        error.classList.remove("hidden")
        valid = false
    } else {
        error.classList.add("hidden")
    }
})
return valid
}
