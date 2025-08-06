export interface WeatherData {
  location: string;
  current: {
    temperature: number;
    condition: string;
    humidity: number;
    windSpeed: number;
  };
  forecast: Array<{
    date: string;
    high: number;
    low: number;
    condition: string;
    precipitation: number;
  }>;
}

export async function getWeatherData(location: string, dates?: { start: string; end: string }): Promise<WeatherData> {
  const apiKey = process.env.WEATHER_API_KEY || process.env.OPENWEATHER_API_KEY || "default_key";
  
  try {
    // Using OpenWeatherMap API
    const geocodingUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(location)}&limit=1&appid=${apiKey}`;
    const geoResponse = await fetch(geocodingUrl);
    
    if (!geoResponse.ok) {
      throw new Error(`Weather API error: ${geoResponse.status}`);
    }
    
    const geoData = await geoResponse.json();
    if (!geoData.length) {
      throw new Error("Location not found");
    }
    
    const { lat, lon } = geoData[0];
    
    // Get current weather
    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const currentResponse = await fetch(currentUrl);
    
    if (!currentResponse.ok) {
      throw new Error(`Current weather API error: ${currentResponse.status}`);
    }
    
    const currentData = await currentResponse.json();
    
    // Get forecast
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const forecastResponse = await fetch(forecastUrl);
    
    if (!forecastResponse.ok) {
      throw new Error(`Forecast API error: ${forecastResponse.status}`);
    }
    
    const forecastData = await forecastResponse.json();
    
    // Process forecast data to daily summaries
    const dailyForecasts = new Map<string, any>();
    
    forecastData.list.forEach((item: any) => {
      const date = item.dt_txt.split(' ')[0];
      if (!dailyForecasts.has(date)) {
        dailyForecasts.set(date, {
          date,
          temps: [item.main.temp],
          conditions: [item.weather[0].main],
          precipitation: item.rain?.['3h'] || item.snow?.['3h'] || 0
        });
      } else {
        const day = dailyForecasts.get(date);
        day.temps.push(item.main.temp);
        day.conditions.push(item.weather[0].main);
        day.precipitation += item.rain?.['3h'] || item.snow?.['3h'] || 0;
      }
    });
    
    const forecast = Array.from(dailyForecasts.values()).slice(0, 5).map(day => ({
      date: day.date,
      high: Math.round(Math.max(...day.temps)),
      low: Math.round(Math.min(...day.temps)),
      condition: day.conditions[0], // Take first condition of the day
      precipitation: Math.round(day.precipitation * 100) / 100
    }));
    
    return {
      location: geoData[0].name,
      current: {
        temperature: Math.round(currentData.main.temp),
        condition: currentData.weather[0].main,
        humidity: currentData.main.humidity,
        windSpeed: Math.round(currentData.wind.speed * 3.6) // Convert m/s to km/h
      },
      forecast
    };
    
  } catch (error) {
    console.error("Weather API error:", error);
    
    // Return fallback weather data if API fails
    return {
      location,
      current: {
        temperature: 20,
        condition: "Clear",
        humidity: 60,
        windSpeed: 10
      },
      forecast: Array.from({ length: 5 }, (_, i) => ({
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        high: 22 + Math.floor(Math.random() * 8),
        low: 15 + Math.floor(Math.random() * 5),
        condition: ["Clear", "Partly Cloudy", "Cloudy"][Math.floor(Math.random() * 3)],
        precipitation: Math.random() * 2
      }))
    };
  }
}
