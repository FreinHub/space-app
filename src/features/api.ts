import axios from 'axios'

const NASA_API_KEY = 'ZV15TgIhwUvoMatL0eiNUg2k39oLm5mXPPaJw5PT'

export const getNasaData = async (date?: string) => {
  const params: any = {
    api_key: NASA_API_KEY,
  }

  if (date) {
    params.date = date
  }

  const response = await axios.get(
    'https://api.nasa.gov/planetary/apod',
    { params }
  )

  return response.data
}
