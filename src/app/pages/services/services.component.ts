import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicesHeroComponent } from '../../features/services-page/services-hero/services-hero.component';
import { ServicesOverviewComponent } from '../../features/services-page/services-overview/services-overview.component';
import { DetailedServicesComponent } from '../../features/services-page/detailed-services/detailed-services.component';
import { TechStackComponent } from '../../features/tech-stack/tech-stack.component';
import { IndustriesComponent } from '../../features/services-page/industries/industries.component';
import { ProcessComponent } from '../../features/about-page/process/process.component';
import { WhyChooseUsComponent } from '../../features/why-choose-us/why-choose-us.component';
import { TestimonialsComponent } from '../../features/testimonials/testimonials.component';
import { FaqComponent } from '../../features/services-page/faq/faq.component';
import { CTAComponent } from '../../features/cta/cta.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [
    CommonModule,
    ServicesHeroComponent,
    ServicesOverviewComponent,
    DetailedServicesComponent,
    TechStackComponent,
    IndustriesComponent,
    ProcessComponent,
    WhyChooseUsComponent,
    TestimonialsComponent,
    FaqComponent,
    CTAComponent,
    ContactComponent
  ],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesPageComponent implements OnInit {
  ngOnInit() {
    window.scrollTo(0, 0);
  }
}
