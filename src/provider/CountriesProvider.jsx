import React, { createContext, useState } from 'react'
import { getCountriesByName } from '../service/api';
import { countryContext } from '../AppContext';



export const CountriesProvider = ({ children }) => {

  const [country, setCountry] = useState(null);
  const [message, setMessage] = useState('');
  const [page, setPage] = useState(1)
  let globalCountry = { country, setCountry, message, handleSearch, page, setPage };

  async function handleSearch(query) {
    if (!query) return;
    // console.log("loading ...");
    setMessage("Loading...")

    try {
      
      const found = await getCountriesByName(query)

      setCountry(found || null);
      setMessage(found ? "" : "No country found.");
    }
    catch (err) {
      console.error("Fetch faild", err);
      setMessage(err.message);
    }

  }

  return (
    <countryContext.Provider value={globalCountry}>
      {children}
    </countryContext.Provider>
  )
}


