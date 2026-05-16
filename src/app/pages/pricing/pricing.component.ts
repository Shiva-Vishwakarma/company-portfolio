import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PricingHeroComponent } from '../../features/pricing-page/pricing-hero/pricing-hero.component';
import { PricingToggleComponent } from '../../features/pricing-page/pricing-toggle/pricing-toggle.component';
import { PricingPlansComponent } from '../../features/pricing-page/pricing-plans/pricing-plans.component';
import { PricingComparisonComponent } from '../../features/pricing-page/pricing-comparison/pricing-comparison.component';
import { EnterpriseSectionComponent } from '../../features/pricing-page/enterprise-section/enterprise-section.component';
import { FAQComponent } from '../../features/tech-page/faq/faq.component';
import { TestimonialsComponent } from '../../features/testimonials/testimonials.component';
import { CTAComponent } from '../../features/cta/cta.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-pricing-page',
  standalone: true,
  imports: [
    CommonModule,
    PricingHeroComponent,
    PricingToggleComponent,
    PricingPlansComponent,
    PricingComparisonComponent,
    EnterpriseSectionComponent,
    FAQComponent,
    TestimonialsComponent,
    CTAComponent,
    ContactComponent
  ],
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.css']
})
export class PricingPageComponent implements OnInit {
  ngOnInit() {
    window.scrollTo(0, 0);
  }
}
