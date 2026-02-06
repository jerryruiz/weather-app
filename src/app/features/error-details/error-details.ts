import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DASHBOARD_MESSAGES } from '../../const/dashboard';

@Component({
  selector: 'app-error-details',
  imports: [RouterLink],
  templateUrl: './error-details.html',
  styleUrl: './error-details.scss',
})
export class ErrorDetails {
  public error = input<string | null>(null);
  public backToDashboard = DASHBOARD_MESSAGES.BACK_TO_DASHBOARD;
}
