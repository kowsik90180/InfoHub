import React, { useState } from 'react'
import axios from 'axios'

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(100)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const convert = async () => {
    try {
      setLoading(true)
      setError('')
      setResult(null)

      const resp = await axios.get('http://localhost:3001/api/currency', {
        params: { amount }
      })

      setResult(resp.data)
    } catch (err) {
      console.log(err)
      setError('Conversion failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2>Currency Converter (INR → USD / EUR)</h2>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ width: 120, padding: 8, marginRight: 10 }}
      />

      <button onClick={convert} style={{ padding: "8px 12px" }}>
        Convert
      </button>

      {loading && <p>Converting...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div style={{ marginTop: 10 }}>
          <p>INR {result.amount_inr} → USD {result.usd.toFixed(2)}</p>
          <p>INR {result.amount_inr} → EUR {result.eur.toFixed(2)}</p>
        </div>
      )}
    </div>
  )
}
