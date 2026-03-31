import { useEffect, useState } from "react"
import axios from "axios"
import type { NasaData } from "./types"

export default function Nasa() {
  const [data, setData] = useState<NasaData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [date, setDate] = useState("2024-01-01")

  const API_KEY = "ZV15TgIhwUvoMatL0eiNUg2k39oLm5mXPPaJw5PT"

  const fetchData = async (selectedDate: string) => {
    try {
      setLoading(true)
      setError(null)

      const res = await axios.get(
        `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${selectedDate}`
      )

      setData(res.data)
    } catch (err) {
      setError("Failed to load NASA data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData(date)
  }, [])

  const changeDate = (days: number) => {
    const newDate = new Date(date)
    newDate.setDate(newDate.getDate() + days)

    const formatted = newDate.toISOString().split("T")[0]

    setDate(formatted)
    fetchData(formatted)
  }

  // LOADING
  if (loading) {
    return <p className="text-center mt-10 text-white">Loading...</p>
  }

  // ERROR
  if (error) {
    return (
      <div className="text-center mt-10">
        <p className="text-red-500">{error}</p>

        <button
          onClick={() => fetchData(date)}
          className="mt-4 bg-white text-black px-4 py-2 rounded"
        >
          Retry
        </button>
      </div>
    )
  }

  // EMPTY
  if (!data) return null

  return (
    <div className="p-6 text-center text-white">
      <h2 className="text-2xl mb-4">{data.title}</h2>

      <img
        src={data.url}
        alt={data.title}
        className="mx-auto rounded-xl max-w-full"
      />

      <p className="mt-4 max-w-xl mx-auto text-gray-300">
        {data.explanation}
      </p>

      {/* КНОПКИ */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => changeDate(-1)}
          className="bg-white text-black px-4 py-2 rounded hover:scale-105 transition"
        >
          ← Prev
        </button>

        <button
          onClick={() => changeDate(1)}
          className="bg-white text-black px-4 py-2 rounded hover:scale-105 transition"
        >
          Next →
        </button>
      </div>

      {/* DATE PICKER */}
      <div className="mt-6">
        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value)
            fetchData(e.target.value)
          }}
          className="text-black px-3 py-2 rounded"
        />
      </div>

      <p className="mt-4 text-gray-400">Date: {data.date}</p>
    </div>
  )
}
