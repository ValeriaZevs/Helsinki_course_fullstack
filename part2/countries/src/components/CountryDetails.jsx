import { useState, useEffect } from 'react'
import axios from 'axios'

const CountryDetails = ({ country }) => {
  const [weather, setWeather] = useState(null)

  const capital = country.capital ? country.capital[0] : null
  const languages = country.languages ? Object.values(country.languages) : []

  useEffect(() => {
    if (!capital) {
      return
    }

    const apiKey = import.meta.env.VITE_WEATHER_KEY
    if (!apiKey) {
      console.warn('VITE_WEATHER_KEY is not set')
      return
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      capital
    )}&units=metric&appid=${apiKey}`

    axios
      .get(url)
      .then((response) => {
        setWeather(response.data)
      })
      .catch((error) => {
        console.error('Error fetching weather:', error)
        setWeather(null)
      })
  }, [capital])

  return (
    <div>
      <h1>{country.name.common}</h1>

      <div>capital {capital || 'N/A'}</div>
      <div>area {country.area}</div>

      <h3>languages:</h3>
      <ul>
        {languages.map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>

      <img
        src={country.flags.png}
        alt={country.flags.alt || `Flag of ${country.name.common}`}
        width="160"
      />

      {capital && weather && (
        <div>
          <h2>Weather in {capital}</h2>
          <div>temperature {weather.main.temp} Celsius</div>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
          <div>wind {weather.wind.speed} m/s</div>
        </div>
      )}
    </div>
  )
}

export default CountryDetails