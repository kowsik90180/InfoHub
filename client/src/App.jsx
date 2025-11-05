import React, { useState } from 'react'
import WeatherModule from './components/WeatherModule'
import CurrencyConverter from './components/CurrencyConverter'
import QuoteGenerator from './components/QuoteGenerator'

export default function App() {
  const [tab, setTab] = useState('Weather')
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <h1>InfoHub</h1>
      <p style={{ color: '#555' }}>Weather • Currency Converter (INR → USD/EUR) • Motivational Quotes</p>
      <div style={{ marginBottom: 12 }}>
        {['Weather','Currency','Quote'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ marginRight:8, padding:'8px 12px', borderRadius:6, border: tab===t?'2px solid #333':'1px solid #ddd', background: tab===t?'#f0f0f0':'white' }}>
            {t}
          </button>
        ))}
      </div>
      <div style={{ border:'1px solid #eee', padding:16, borderRadius:8, background:'#fafafa' }}>
        {tab === 'Weather' && <WeatherModule />}
        {tab === 'Currency' && <CurrencyConverter />}
        {tab === 'Quote' && <QuoteGenerator />}
      </div>
      <footer style={{ marginTop:20, color:'#888', fontSize:13 }}>
        Built for ByteXL — InfoHub demo. Run server & client as described in README.
      </footer>
    </div>
  )
}