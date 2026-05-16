import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../features/hero/hero.component';
import { BrandsComponent } from '../../features/brands/brands.component';
import { AboutComponent } from '../../features/about/about.component';
import { ServicesComponent } from '../../features/services/services.component';
import { ProjectsComponent } from '../../features/projects/projects.component';
import { TechStackComponent } from '../../features/tech-stack/tech-stack.component';
import { WhyChooseUsComponent } from '../../features/why-choose-us/why-choose-us.component';
import { TestimonialsComponent } from '../../features/testimonials/testimonials.component';
import { TeamComponent } from '../../features/team/team.component';
import { PricingComponent } from '../../features/pricing/pricing.component';
import { CTAComponent } from '../../features/cta/cta.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    BrandsComponent,
    AboutComponent,
    ServicesComponent,
    ProjectsComponent,
    TechStackComponent,
    WhyChooseUsComponent,
    TestimonialsComponent,
    TeamComponent,
    PricingComponent,
    CTAComponent,
    ContactComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {}
