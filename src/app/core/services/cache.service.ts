import { Injectable, signal, computed } from '@angular/core';

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

@Injectable({ providedIn: 'root' })
export class CacheService {
  private static readonly DEFAULT_TTL_MS = 2 * 60 * 60 * 1000;
  private readonly prefix = 'weather_cache_';
  private ttlMs = signal(CacheService.DEFAULT_TTL_MS);
  readonly ttlHours = computed(() => Math.round(this.ttlMs() / (60 * 60 * 1000)));

  setTtlHours(hours: number): void {
    if (hours < 1) hours = 1;
    this.ttlMs.set(hours * 60 * 60 * 1000);
  }

  getTtlHours(): number {
    return this.ttlMs() / (60 * 60 * 1000);
  }

  private storageKey(type: string, key: string): string {
    return `${this.prefix}${type}_${key}`;
  }

  get<T>(type: string, key: string): T | null {
    try {
      const raw = localStorage.getItem(this.storageKey(type, key));

      if (!raw) return null;
      const entry: CacheEntry<T> = JSON.parse(raw);

      if (Date.now() > entry.expiresAt) {
        this.remove(type, key);
        return null;
      }

      return entry.data;
    } catch {
      return null;
    }
  }

  set<T>(type: string, key: string, data: T): void {
    try {
      const entry: CacheEntry<T> = {
        data,
        expiresAt: Date.now() + this.ttlMs(),
      };
      localStorage.setItem(this.storageKey(type, key), JSON.stringify(entry));
    } catch (e) {}
  }

  remove(type: string, key: string): void {
    try {
      localStorage.removeItem(this.storageKey(type, key));
    } catch {}
  }
}
