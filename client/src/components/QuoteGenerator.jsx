import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function QuoteGenerator() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchQuote = async () => {
    try {
      setLoading(true)
      setError('')

      const resp = await axios.get('http://localhost:3001/api/quote')
      setQuote(resp.data)

    } catch (err) {
      console.log(err)
      setError("Could not load a quote.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <div>
      <h2>Motivational Quote</h2>

      <button onClick={fetchQuote} style={{ padding: '8px 12px', marginBottom: 10 }}>
        New Quote
      </button>

      {loading && <p>Loading quote...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {quote && (
        <blockquote style={{ fontStyle: 'italic', marginTop: 10 }}>
          "{quote.content}" — <strong>{quote.author}</strong>
        </blockquote>
      )}
    </div>
  )
}
