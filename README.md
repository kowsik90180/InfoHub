# InfoHub - ByteXL Coding Challenge (Minimal Full-stack)

This repository contains a minimal full-stack single-page app (React + Node/Express) that provides:
- Weather information (INR default city: Hyderabad; uses OpenWeatherMap if API key provided)
- Currency conversion (INR → USD / EUR) using exchangerate.host
- Motivational Quote generator (Quotable API with fallback)

## Structure
```
InfoHub-Challenge/
├─ server/          # Express backend
└─ client/          # Vite + React frontend (src/...)
```

## How to run locally

### 1) Server
```
cd server
npm install
# copy .env.example to .env and optionally fill OPENWEATHER_API_KEY
cp .env.example .env
# then
npm start
```
Server runs on port 3001 by default. Endpoints:
- GET /api/weather?city=Hyderabad
- GET /api/currency?amount=100
- GET /api/quote

If you don't provide an OpenWeather API key, the server returns mock weather data.

### 2) Client
```
cd client
npm install
npm run dev
```
Vite will start (usually at http://localhost:5173). The client calls `/api/*` relative paths — for local dev, you can run the client and server simultaneously and set up a proxy or run both in separate terminals. For quick testing, open a terminal and use `PORT=3001 npm start` in server and `npm run dev` in client; then in a separate terminal you can use a small proxy or use the full endpoint like `http://localhost:3001/api/weather` in the client code if needed.

### Notes for deployment
- This project is ready for deployment on platforms like Vercel (client) + serverless functions, or a single VPS combining both builds.
- Ensure environment variables are set (OPENWEATHER_API_KEY) if you want real weather data.

## Deliverables included
- Source code for client and server
- .env.example for server
- This README

Good luck — tweak UI, add styling, or switch endpoints to your preferred APIs.