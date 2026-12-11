export interface WeatherLocation {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface Measurement {
  date: string;
  celsius: number;
  precipitation: number;
  windSpeed: number;
}
