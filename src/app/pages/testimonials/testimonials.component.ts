import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import specialized testimonial features
import { TestimonialsHeroComponent } from '../../features/testimonials-page/testimonials-hero/testimonials-hero.component';
import { TrustMetricsComponent } from '../../features/testimonials-page/trust-metrics/trust-metrics.component';
import { FeaturedTestimonialsComponent } from '../../features/testimonials-page/featured-testimonials/featured-testimonials.component';
import { TestimonialsGridComponent } from '../../features/testimonials-page/testimonials-grid/testimonials-grid.component';
import { ResultsDashboardComponent } from '../../features/testimonials-page/results-dashboard/results-dashboard.component';

// Import shared components
import { TestimonialsComponent } from '../../features/testimonials/testimonials.component';
import { TechStackComponent } from '../../features/tech-stack/tech-stack.component';
import { CTAComponent } from '../../features/cta/cta.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-testimonials-page',
  standalone: true,
  imports: [
    CommonModule,
    TestimonialsHeroComponent,
    TrustMetricsComponent,
    FeaturedTestimonialsComponent,
    TestimonialsGridComponent,
    ResultsDashboardComponent,
    TestimonialsComponent,
    TechStackComponent,
    CTAComponent,
    ContactComponent
  ],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsPageComponent implements OnInit {
  ngOnInit() {
    window.scrollTo(0, 0);
  }
}
