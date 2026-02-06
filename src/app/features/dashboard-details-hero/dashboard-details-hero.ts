import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-details-hero',
  imports: [],
  templateUrl: './dashboard-details-hero.html',
  styleUrl: './dashboard-details-hero.scss',
})
export class DashboardDetailsHero {
  private route = inject(Router);

  backToDashboard(): void {
    this.route.navigate(['/']);
  }
}
