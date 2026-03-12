/**
 * api.ts
 * Weather API integration using OpenWeatherMap.
 * Uses Fetch API with async/await.
 */
export interface WeatherData {
    city: string;
    country: string;
    temperature: number;
    feelsLike: number;
    condition: string;
    description: string;
    humidity: number;
    windSpeed: number;
    icon: string;
}
/** Fetch weather data for a given city */
export declare function fetchWeather(city: string): Promise<WeatherData>;
/** Render weather data into the given container */
export declare function renderWeather(container: HTMLElement, data: WeatherData): void;
/** Render an error state into the container */
export declare function renderWeatherError(container: HTMLElement, message: string): void;
/** Main entry: fetch and render weather for a city */
export declare function loadWeather(container: HTMLElement, city: string): Promise<void>;
