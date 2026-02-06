import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, catchError, of, forkJoin } from 'rxjs';
import {
  CurrentWeatherResponse,
  ForecastResponse,
  WeatherLocationData,
} from '../models/weather.model';
import { CacheService } from './cache.service';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private http = inject(HttpClient);
  private cache = inject(CacheService);

  private UrlParams(key: string, days?: string): HttpParams {
    return new HttpParams()
      .set('postal_code', key)
      .set('lang', 'es')
      .set('country', 'US')
      .set('key', environment.API_KEY)
      .set('units', 'I')
      .set('days', days ?? '1');
  }

  getWeatherData(zipCode: string): Observable<WeatherLocationData | null> {
    const zip = zipCode.trim();

    const cached = this.cache.get<WeatherLocationData>('weather_full', zip);
    if (cached) return of(cached);

    return forkJoin({
      current: this.http.get<CurrentWeatherResponse>(`${environment.BASE_URL}/current`, {
        params: this.UrlParams(zip),
      }),
      forecast: this.http.get<ForecastResponse>(`${environment.BASE_URL}/forecast/daily`, {
        params: this.UrlParams(zip, '5'),
      }),
    }).pipe(
      map(({ current, forecast }) => {
        const main = current?.data?.[0];
        if (!main) return null;

        const result: WeatherLocationData = {
          zipCode: zip,
          cityName: main.city_name || zip,
          current: {
            temp: main.temp,
            humidity: main.rh,
            description: main.weather?.description ?? '',
            icon: main.weather?.icon ?? '',
            sunrise: main.sunrise ?? '',
            sunset: main.sunset ?? '',
          },
          forecast: (forecast?.data || []).slice(0, 5).map((forecastData) => ({
            date: forecastData.valid_date ?? forecastData.datetime,
            highTemp: forecastData.high_temp,
            lowTemp: forecastData.low_temp,
            humidity: forecastData.rh,
            description: forecastData.weather?.description ?? '',
            icon: forecastData.weather?.icon ?? '',
            pop: forecastData.pop,
            windSpd: forecastData.wind_spd,
            uv: forecastData.uv ?? 0,
          })),
        };

        this.cache.set('weather_full', zip, result);
        return result;
      }),
      catchError((err) => {
        console.error('Error fetching weather:', err);
        return of(null);
      }),
    );
  }

  getIconUrl(iconCode: string): string {
    if (!iconCode) return '';
    return `https://www.weatherbit.io/static/img/icons/${iconCode}.png`;
  }
}
