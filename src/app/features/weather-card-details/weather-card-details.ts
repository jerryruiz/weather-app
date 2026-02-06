import { Component, inject, input } from '@angular/core';
import { formatDate } from '../../utils/format-date';
import { WeatherLocationData } from '../../core/models/weather.model';
import { WeatherService } from '../../core/services/weather.service';

@Component({
  selector: 'app-weather-card-details',
  imports: [],
  templateUrl: './weather-card-details.html',
  styleUrl: './weather-card-details.scss',
})
export class WeatherCardDetails {
  private weatherService = inject(WeatherService);

  public w = input<WeatherLocationData>();
  public formatDate = formatDate;

  getIconUrl(iconCode: string): string {
    return this.weatherService.getIconUrl(iconCode);
  }
}
