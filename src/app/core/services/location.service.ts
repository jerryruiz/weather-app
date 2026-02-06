import { Injectable, signal, computed } from '@angular/core';
import { LocationItem } from '../models/location.model';

const STORAGE_KEY = 'weather_locations';

@Injectable({ providedIn: 'root' })
export class LocationService {
  private _locations = signal<LocationItem[]>(this.getInitialData());
  readonly locations = this._locations.asReadonly();

  private getInitialData(): LocationItem[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  }

  add(zipCode: string, cityName?: string): void {
    const normalized = zipCode.trim();
    if (!normalized || this._locations().some((location) => location.zipCode === normalized))
      return;

    const updated = [...this._locations(), { zipCode: normalized, cityName, addedAt: Date.now() }];
    this._locations.set(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  remove(zipCode: string): void {
    const updated = this._locations().filter((l) => l.zipCode !== zipCode.trim());
    this._locations.set(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  has(zipCode: string): boolean {
    return this.locations().some((l) => l.zipCode === zipCode.trim());
  }
}
