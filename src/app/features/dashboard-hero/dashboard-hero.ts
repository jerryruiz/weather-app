import { Component, computed, inject, output } from '@angular/core';
import { CacheService } from '../../core/services/cache.service';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-dashboard-hero',
  imports: [NgbDropdownModule],
  templateUrl: './dashboard-hero.html',
  styleUrl: './dashboard-hero.scss',
})
export class DashboardHero {
  public openAddLocation = output<void>();
  private cacheService = inject(CacheService);

  cacheTtlHours = computed(() => this.cacheService.getTtlHours());

  openAddLocationClick(): void {
    this.openAddLocation.emit();
  }

  setCacheTtlHours(hours: number): void {
    this.cacheService.setTtlHours(hours);
  }
}
