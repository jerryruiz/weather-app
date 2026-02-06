export interface CurrentWeatherResponse {
  data: Array<{
    temp: number;
    rh: number;
    weather: { description: string; icon: string; code: number };
    sunrise: string;
    sunset: string;
    city_name: string;
    ob_time?: string;
  }>;
}

export interface ForecastDayItem {
  valid_date: string;
  datetime: string;
  ts: number;
  high_temp: number;
  low_temp: number;
  temp?: number;
  rh: number;
  weather: { description: string; icon: string; code: number };
  pop: number;
  precip: number;
  snow: number;
  wind_spd: number;
  wind_cdir_full: string;
  pres: number;
  uv: number;
  sunrise_ts: number;
  sunset_ts: number;
}

export interface ForecastResponse {
  city_name: string;
  country_code: string;
  state_code?: string;
  data: ForecastDayItem[];
}

export interface ForecastDayData {
  date: string;
  highTemp: number;
  lowTemp: number;
  humidity: number;
  description: string;
  icon: string;
  pop: number;
  windSpd: number;
  uv: number;
}

export interface WeatherLocationData {
  zipCode: string;
  cityName: string;
  current: {
    temp: number;
    humidity: number;
    description: string;
    icon: string;
    sunrise: string;
    sunset: string;
  };
  forecast: Array<ForecastDayData>;
}
