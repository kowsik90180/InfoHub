import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function WeatherModule() {
  const [city, setCity] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name")
      return;
    }
    try {
      setLoading(true);
      setError('');
      setData(null);

      const resp = await axios.get(`http://localhost:3001/api/weather`, {
        params: { city }
      });

      setData(resp.data);
    } catch {
      setError("City not found. Try another one!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Weather</h2>

      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter any city..."
        onKeyDown={(e) => e.key === 'Enter' && fetchWeather()}
        style={{ padding: 8, marginRight: 10 }}
      />

      <button onClick={fetchWeather} style={{ padding: "8px 12px" }}>
        Get
      </button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <div style={{ marginTop: 10 }}>
          <p><strong>{data.city}</strong></p>
          <p>Temperature: {data.temperature_c} °C</p>
          <p>Condition: {data.condition}</p>
        </div>
      )}
    </div>
  );
}
