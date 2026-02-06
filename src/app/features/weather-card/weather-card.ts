import { Component, inject, input } from '@angular/core';
import { WeatherService } from '../../core/services/weather.service';
import { WeatherLocationData } from '../../core/models/weather.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-weather-card',
  imports: [RouterLink],
  templateUrl: './weather-card.html',
  styleUrl: './weather-card.scss',
})
export class WeatherCard {
  private weatherService = inject(WeatherService);
  public readonly w = input<WeatherLocationData | null>(null);
  public readonly zipCode = input<string>('');

  getIconUrl(iconCode: string): string {
    return this.weatherService.getIconUrl(iconCode);
  }
}
