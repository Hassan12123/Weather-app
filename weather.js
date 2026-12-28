const input = document.getElementById('city')
const btn = document.getElementById('btn')
const statusText = document.getElementById('status')
const result = document.getElementById('result')

const get_weather = async () => {
    const city = input.value.trim()
    if (city === "")
        return

    statusText.textContent = "Loading..."
    result.classList.add('hidden')

    try {
        const url1 = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        const res1 = await fetch(url1)
        const data1 = await res1.json()

        if (!data1.results) {
            statusText.textContent = "CITY NOT FOUND"
            return
        }
        const { latitude, longitude, name, country } = data1.results[0]

        const url2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m`
        const res2 = await fetch(url2)
        const data2 = await res2.json()
        const now = data2.current

        document.getElementById('place').textContent = `${name}, ${country}`
        document.getElementById('temp').textContent = `${now.temperature_2m}°C`
        document.getElementById('feels').textContent = `${now.apparent_temperature}°C`
        document.getElementById('humidity').textContent = `${now.relative_humidity_2m}%`
        document.getElementById('wind').textContent = `${now.wind_speed_10m} km/h`

        statusText.textContent = ""
        result.classList.remove('hidden')
    } catch (error) {
        statusText.textContent = "Data not Found"
    }
}

btn.addEventListener("click", get_weather)