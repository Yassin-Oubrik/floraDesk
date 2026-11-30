export function currentDate() {
    const elementdate = document.getElementById("currentDate")
    elementdate.textContent = new Date().toLocaleDateString("fr-FR", {dateStyle: "full"})
}