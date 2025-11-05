const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());

// ✅ WEATHER API
// ✅ WEATHER API - REAL DATA
app.get('/api/weather', async (req, res) => {
  const city = req.query.city || 'Hyderabad';
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;

    const response = await axios.get(url);
    const weather = response.data;

    res.json({
      city: weather.name,
      temperature_c: weather.main.temp,
      condition: weather.weather[0].description
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: "City not found" });
  }
});

// ✅ CURRENCY API
app.get('/api/currency', async (req, res) => {
  const amount = Number(req.query.amount);
  
  try {
    const resp = await axios.get("https://api.exchangerate-api.com/v4/latest/INR");
    
    res.json({
      amount_inr: amount,
      usd: amount * resp.data.rates.USD,
      eur: amount * resp.data.rates.EUR
    });
  } catch {
    res.status(500).json({ error: "Currency conversion failed" });
  }
});

// ✅ QUOTE API
app.get('/api/quote', async (req, res) => {
  const fallbackQuotes = [
    { content: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { content: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
    { content: "Your limitation—it's only your imagination.", author: "Unknown" },
    { content: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
    { content: "Dream it. Wish it. Do it.", author: "Unknown" }
  ];

  try {
    const response = await axios.get("https://type.fit/api/quotes", { timeout: 3000 });
    const quotes = response.data;

    const random = quotes[Math.floor(Math.random() * quotes.length)];
    res.json({
      content: random.text,
      author: random.author || "Unknown"
    });

  } catch (err) {
    console.log("Quote API failed → using fallback.");

    const random = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    res.json(random);
  }
});


const PORT = 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
