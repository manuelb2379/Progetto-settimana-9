/* dove si leggono gli url relativi a key e token di .env*/
const OMDB_URL = 'https://www.omdbapi.com/'

export const omdbUrl = (params) =>
  `${OMDB_URL}?${new URLSearchParams({ apikey: import.meta.env.VITE_OMDB_KEY, ...params })}`

export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'

export const authHeaders = () => ({
  Authorization: `Bearer ${import.meta.env.VITE_REVIEWS_TOKEN}`,
})

/* omdb risponde 200 anche quando non trova niente, l'errore arriva nel campo Response */
export const checkOmdb = (data) => {
  if (data.Response === 'False') throw new Error(data.Error)
  return data
}