import { API_Con_DATA_URL } from "../util/config";


export async function getCountriesByName(query){

    const api = `${API_Con_DATA_URL}?q=${encodeURIComponent(query)}`;

      const res = await fetch(api, { headers: { Authorization: `${import.meta.env.VITE_COUNTRIES_KEY}` } });

      const data = await res.json();
      console.log("names:", data.data.objects[0]);

      const list = data.data.objects;
      const exact = list.find((c) => c.names?.common?.toLowerCase() === query.toLowerCase());
      const found = exact || list[0];

      return found;
}