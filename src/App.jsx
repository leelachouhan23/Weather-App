import  { useState, useEffect } from "react";
import useDebounce from "./Components/Debounce.jsx";



function App() {
  const [query, setQuery] = useState("New York");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔥 Use Debounce Hook
  const debouncedQuery = useDebounce(query, 500);
  const API_KEY = "55140bef13c48664c68c05e193f57bf5";
  useEffect(() => {
    if (!debouncedQuery) return;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${debouncedQuery}&units=metric&appid=${API_KEY}`
        );

        if (!res.ok) throw new Error("City not found");

        const data = await res.json();
        setWeather(data);
      } catch (err) {
        setError(err.message);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [debouncedQuery]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Weather App 🌦️</h1>

      <input
        type="text"
        placeholder="Enter city..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "10px", width: "250px" }}
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div>
          <h2>{weather.name}</h2>
          <p>🌡️ Temp: {weather.main.temp}°C</p>
          <p>🌥️ Weather: {weather.weather[0].main}</p>
        </div>
      )}
    </div>
  );
}

export default App;