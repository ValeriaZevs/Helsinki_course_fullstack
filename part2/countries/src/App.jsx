import { useState, useEffect } from 'react'
import axios from 'axios'
import CountryDetails from './components/CountryDetails'

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(null)

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then((response) => {
        setCountries(response.data)
      })
  }, [])

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    setSelectedCountry(null)
  }

  const filteredCountries = query.trim() === ''
    ? []
    : countries.filter((country) =>
        country.name.common.toLowerCase().includes(query.trim().toLowerCase())
      )

  const countryToShow =
    selectedCountry || (filteredCountries.length === 1 ? filteredCountries[0] : null)

  return (
    <div>
      <div>
        find countries{' '}
        <input value={query} onChange={handleQueryChange} />
      </div>

      {countryToShow ? (
        <CountryDetails key={countryToShow.cca3} country={countryToShow} />
      ) : filteredCountries.length > 10 ? (
        <div>Too many matches, specify another filter</div>
      ) : (
        <div>
          {filteredCountries.map((country) => (
            <div key={country.cca3}>
              {country.name.common}{' '}
              <button onClick={() => setSelectedCountry(country)}>show</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App