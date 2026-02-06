import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocationService } from '../../core/services/location.service';
import { TabsComponent } from '../../shared/components/tabs/tabs.component';
import { TabContentDirective } from '../../shared/components/tabs/tab-content.directive';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { CacheService } from '../../core/services/cache.service';
import type { WeatherLocationData } from '../../core/models/weather.model';
import { WeatherService } from '../../core/services/weather.service';
import { TabItem } from '../../interfaces/tab.interface';
import { ERROR_MESSAGES } from '../../const/error-messages';
import { DASHBOARD_MODAL_MESSAGES } from '../../const/dashboard-modal-messages';
import { WeatherCard } from '../weather-card/weather-card';
import { DashboardHero } from '../dashboard-hero/dashboard-hero';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { WeatherSpinner } from '../../shared/components/weather-spinner/weather-spinner';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    TabsComponent,
    TabContentDirective,
    ModalComponent,
    WeatherCard,
    DashboardHero,
    NgbDropdownModule,
    WeatherSpinner,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  protected locationService = inject(LocationService);
  private weatherService = inject(WeatherService);
  private cacheService = inject(CacheService);

  tabsList = computed<TabItem[]>(() =>
    this.locationService.locations().map((loc) => ({
      id: loc.zipCode,
      label: loc.cityName ? `${loc.cityName} (${loc.zipCode})` : loc.zipCode,
    })),
  );

  showAddModal = signal(false);
  showCloseConfirmModal = signal(false);
  showSuccessModal = signal(false);
  showErrorModal = signal(false);
  modalMessage = signal('');

  newZip = signal('');
  tabToClose = signal<string | null>(null);
  cacheTtlHours = computed(() => this.cacheService.getTtlHours());
  weatherByZip = signal<Record<string, WeatherLocationData | null>>({});

  openAddLocation(): void {
    this.newZip.set('');
    this.showAddModal.set(true);
  }

  setErrorModal(message: string): void {
    this.modalMessage.set(message);
    this.showErrorModal.set(true);
    this.showAddModal.set(false);
  }

  confirmAddLocation(): void {
    const zip = this.newZip().trim();
    console.log('confirmAddLocation', zip);
    if (!zip) {
      this.setErrorModal(ERROR_MESSAGES.INVALID_ZIP_CODE);
      return;
    }

    if (this.locationService.has(zip)) {
      this.setErrorModal(ERROR_MESSAGES.ZIP_CODE_ALREADY_EXISTS);
      return;
    }

    this.weatherService.getWeatherData(zip).subscribe((data) => {
      console.log('getWeatherData', data);
      if (!data) {
        this.setErrorModal(ERROR_MESSAGES.ERROR_GETTING_WEATHER);
        return;
      }

      this.weatherByZip.update((m) => ({ ...m, [zip]: data }));
      this.locationService.add(zip, data.cityName);
      this.modalMessage.set(DASHBOARD_MODAL_MESSAGES.ADD_LOCATION);
      this.showSuccessModal.set(true);
      this.showAddModal.set(false);
    });
  }

  cancelAddLocation(): void {
    this.showAddModal.set(false);
  }

  onTabCloseRequest(id: string): void {
    this.tabToClose.set(id);
    this.showCloseConfirmModal.set(true);
  }

  confirmCloseTab(): void {
    const id = this.tabToClose();
    if (id) {
      this.locationService.remove(id);
      this.weatherByZip.update((m) => {
        const next = { ...m };
        delete next[id];
        return next;
      });
      this.modalMessage.set(DASHBOARD_MODAL_MESSAGES.SUCCESS_MESSAGE);
      this.showSuccessModal.set(true);
    }

    this.showCloseConfirmModal.set(false);
    this.tabToClose.set(null);
  }

  cancelCloseTab(): void {
    this.showCloseConfirmModal.set(false);
    this.tabToClose.set(null);
  }

  closeSuccess(): void {
    this.showSuccessModal.set(false);
  }

  closeError(): void {
    this.showErrorModal.set(false);
  }

  setCacheTtlHours(hours: number): void {
    this.cacheService.setTtlHours(hours);
  }

  loadWeatherForZip(zipCode: string): void {
    if (this.weatherByZip()[zipCode] !== undefined) {
      return;
    }

    this.weatherService.getWeatherData(zipCode).subscribe((data) => {
      this.weatherByZip.update((m) => ({ ...m, [zipCode]: data }));
    });
  }

  getWeather(zipCode: string): WeatherLocationData | null {
    return this.weatherByZip()[zipCode] ?? null;
  }

  getIconUrl(iconCode: string): string {
    return this.weatherService.getIconUrl(iconCode);
  }

  onActiveTabChange(id: string): void {
    this.loadWeatherForZip(id);
  }
}
