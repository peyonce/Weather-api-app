import React, { useState, useEffect } from "react";
import styles from './Home.module.css'; // Import CSS Module styles

interface WeatherData {
    name: string;
    main: {
        temp: number;
        humidity: number;
    };
    wind: {
        speed: number;
    };
    weather: {
        description: string;
    }[];
}

const Home: React.FC = () => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [city, setCity] = useState<string>(""); // search input
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    const fetchWeather = async (location: string) => {
        try {
            setLoading(true);
            setError("");
            const apiKey = "YOUR_OPENWEATHER_API_KEY"; // 🔑 replace with your API key
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`
            );
            if (!response.ok) {
                throw new Error("City not found");
            }
            const data: WeatherData = await response.json();
            setWeather(data);
            localStorage.setItem("lastCity", location);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const savedCity = localStorage.getItem("lastCity");
        if (savedCity) {
            fetchWeather(savedCity);
        }
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (city.trim() !== "") {
            fetchWeather(city);
            setCity("");
        }
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>🌤 Weather App</h1>
            <form onSubmit={handleSearch} className={styles.searchForm}>
                <input
                    type="text"
                    placeholder="Enter city name"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={styles.searchInput}
                />
                <button type="submit" className={styles.searchButton}>Search</button>
            </form>

            {loading && <p className={styles.loading}>Loading...</p>}
            {error && <p className={styles.error}>{error}</p>}

            {weather && (
                <div className={styles.weatherCard}>
                    <h2>{weather.name}</h2>
                    <p>{weather.weather[0].description}</p>
                    <p>🌡 Temperature: {weather.main.temp} °C</p>
                    <p>💧 Humidity: {weather.main.humidity}%</p>
                    <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
                </div>
            )}
        </div>
    );
};

export default Home;
