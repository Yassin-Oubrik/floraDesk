export async function metello(ville) {
    try {
        //pour demande les cordoner
        const rescord = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr`
            // &countryCode=MA
            // encodeURIComponent
        )
        if (!rescord.ok) throw new Error(`Erreur ${rescord.status}`)
        const datacord = await rescord.json()
        console.log(datacord)
        // if (!datacord.results || datacord.results.length === 0) throw new Error("Ville introuvable")
        const y = datacord.results[0].latitude
        const x = datacord.results[0].longitude
        console.log(x,y)
        //pour demande les info de metello
        const res = await fetch(
         `https://api.open-meteo.com/v1/forecast?latitude=${y}&longitude=${x}&current=temperature_2m,wind_speed_10m&daily=precipitation_sum,precipitation_probability_max&forecast_days=1&timezone=auto`                )
                
        if (!res.ok) throw new Error(`Erreur ${res.status}`)
        const data = await res.json()
        console.log(data);

        const infometeo = data.current
        const temp = infometeo.temperature_2m
        const wind = infometeo.wind_speed_10m
        const rain = data.daily.precipitation_sum[0]
        const propable = data.daily.precipitation_probability_max[0]
        const advice = conseil(propable)

        return {
            name: datacord.results[0].name,
            temperature: temp,
            wind: wind,
            precipitation: rain,
            advice: advice
        }
    } catch (error) {
        console.log(error.message)
        throw error

    }
}
export function affichermeteo() {
    const btn = document.getElementById("searchmeteo")
    const ville = document.getElementById("cityinput")
    const result = document.getElementById("meteoesult")
    const city = document.getElementById("meteocity")
    const temp = document.getElementById("temperature")
    const wind = document.getElementById("windSpeed")
    const rain = document.getElementById("precipitation")
    const advice = document.getElementById("meteoadvice")
    const error = document.getElementById("meteoerror")
    btn.addEventListener("click", async () => {
        const nom = ville.value.trim()
        result.classList.add("hidden")
        error.classList.add("hidden")
        // if (!nom) {
        //     error.textContent = "veuillez saisir une ville"
        //     error.classList.remove("hidden")
        //     return
        // }
        document.body.classList.add("cursor-progress")
        try {
            const data = await metello(nom)
            city.textContent = data.name
            temp.textContent = `${data.temperature} °C`
            wind.textContent = `${data.wind} km/h`
            rain.textContent = `${data.precipitation} mm`
            advice.textContent = data.advice
            result.classList.remove("hidden")
        } catch (err) {
            error.textContent = 'La ville demandées est introuvables.'
            error.classList.remove("hidden")
            setTimeout(() => {
                error.classList.add("hidden")
            }, 3000);
        }finally{
            document.body.classList.remove("cursor-progress")
        }
    })
}
function conseil(p) {
    if (p <= 10) return "Temps sec : vérifiez l'humidité du sol et maintenez un arrosage régulier selon les besoins des plantes."
    if (p <= 30) return "Faible risque de pluie : surveillez les prévisions et vérifiez l'humidité du substrat."
    if (p <= 60) return "Risque modéré : adaptez l'arrosage aux précipitations attendues et protégez les plantes sensibles."
    if (p <= 80) return "Risque élevé : réduisez l'arrosage extérieur et vérifiez les systèmes d'évacuation d'eau."
    return "Forte probabilité de pluie : protégez les plantes sensibles aux excès d'eau et vérifiez le drainage."
}

