import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WeatherService } from '../../core/services/weather.service';
import type { WeatherLocationData } from '../../core/models/weather.model';
import { WeatherSpinner } from '../../shared/components/weather-spinner/weather-spinner';
import { ERROR_MESSAGES } from '../../const/error-messages';
import { DashboardDetailsHero } from '../dashboard-details-hero/dashboard-details-hero';
import { ErrorDetails } from '../error-details/error-details';
import { WeatherCard } from '../weather-card/weather-card';
import { WeatherCardDetails } from '../weather-card-details/weather-card-details';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [
    CommonModule,
    WeatherSpinner,
    DashboardDetailsHero,
    ErrorDetails,
    WeatherCard,
    WeatherCardDetails,
  ],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss',
})
export class DetailComponent {
  private route = inject(ActivatedRoute);
  private weatherService = inject(WeatherService);

  zipCode = signal<string>('');
  data = signal<WeatherLocationData | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const zip = params.get('zip') ?? '';
      this.zipCode.set(zip);

      if (!zip) {
        this.data.set(null);
        this.loading.set(false);
        this.error.set(ERROR_MESSAGES.ZIP_CODE_NOT_FOUND);
        return;
      }

      this.loading.set(true);
      this.error.set(null);

      this.weatherService.getWeatherData(zip).subscribe((result) => {
        if (!result) {
          this.data.set(null);
          this.error.set(ERROR_MESSAGES.ERROR_GETTING_WEATHER);
          this.loading.set(false);
        }

        this.data.set(result);
        this.error.set(null);
        this.loading.set(false);
      });
    });
  }

  getIconUrl(iconCode: string): string {
    return this.weatherService.getIconUrl(iconCode);
  }

  formatDate(dateStr: string): string {
    const d = new Date(dateStr + 'T12:00:00');
    return d.toLocaleDateString('es-ES', { weekday: 'short', month: 'short', day: 'numeric' });
  }
}
