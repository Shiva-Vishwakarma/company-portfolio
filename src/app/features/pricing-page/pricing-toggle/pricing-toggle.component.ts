import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pricing-toggle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing-toggle.component.html',
  styleUrls: ['./pricing-toggle.component.css']
})
export class PricingToggleComponent {
  isYearly = signal(false);

  toggle() {
    this.isYearly.set(!this.isYearly());
  }

  setYearly(val: boolean) {
    this.isYearly.set(val);
  }
}
