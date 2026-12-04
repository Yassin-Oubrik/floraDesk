export async function metello(ville) {
    try {
        //pour demande les cordoner
        const rescord = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr`
            // &countryCode=MA
        )
        if (!rescord.ok) throw new Error(`Erreur ${rescord.status}`)
        const datacord = await rescord.json()
        console.log(datacord)
        // if (!datacord.results || datacord.results.length === 0) throw new Error("Ville introuvable")
        const y = datacord.results[0].latitude
        const x = datacord.results[0].longitude
        //pour demande les info de metello
        const resmeteo = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${y}&longitude=${x}&current=temperature_2m,wind_speed_10m&daily=precipitation_sum&forecast_days=1&timezone=auto`
                )
        if (!resmeteo.ok) throw new Error(`Erreur ${resmeteo.status}`)
        const datameteo = await resmeteo.json()
        console.log(datameteo);

        const infometeo = datameteo.current
        const temp = infometeo.temperature_2m
        const wind = infometeo.wind_speed_10m
        const rain = datameteo.daily.precipitation_sum[0]
        const advice = conseil(temp, wind, rain)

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
        }
    })
}
function conseil(temp, wind, rain) {
    if (temp <= 2) {
        return "Attention au froid : protéger les plantes."
    }
    if (temp >= 35) {
        return "Il fait chaud : arroser les plantes."
    }
    if (wind >= 40) {
        return "Vent fort : protéger les plantes."
    }
    if (rain > 0) {
        return "Il pleut : réduire l'arrosage."
    }
    return "Temps normal : continuer l'arrosage habituel."
}

