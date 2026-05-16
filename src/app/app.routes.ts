import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutPageComponent } from './pages/about/about.component';
import { ServicesPageComponent } from './pages/services/services.component';
import { PortfolioPageComponent } from './pages/portfolio/portfolio.component';
import { CaseStudyPageComponent } from './pages/case-study/case-study.component';
import { TechnologiesPageComponent } from './pages/technologies/technologies.component';
import { PricingPageComponent } from './pages/pricing/pricing.component';
import { TeamPageComponent } from './pages/team/team.component';
import { TestimonialsPageComponent } from './pages/testimonials/testimonials.component';
import { BlogPageComponent } from './pages/blog/blog.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutPageComponent },
  { path: 'services', component: ServicesPageComponent },
  { path: 'portfolio', component: PortfolioPageComponent },
  { path: 'technologies', component: TechnologiesPageComponent },
  { path: 'pricing', component: PricingPageComponent },
  { path: 'team', component: TeamPageComponent },
  { path: 'testimonials', component: TestimonialsPageComponent },
  { path: 'blog', component: BlogPageComponent },
  { path: 'case-study/:id', component: CaseStudyPageComponent },
  { path: '**', redirectTo: '' }
];
