import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioHeroComponent } from '../../features/portfolio-page/portfolio-hero/portfolio-hero.component';
import { PortfolioFilterComponent } from '../../features/portfolio-page/portfolio-filter/portfolio-filter.component';
import { ProjectsGridComponent } from '../../features/portfolio-page/projects-grid/projects-grid.component';
import { ProjectShowcaseComponent } from '../../features/portfolio-page/project-showcase/project-showcase.component';
import { ProjectGalleryComponent } from '../../features/portfolio-page/project-gallery/project-gallery.component';
import { TechStackComponent } from '../../features/tech-stack/tech-stack.component';
import { TestimonialsComponent } from '../../features/testimonials/testimonials.component';
import { AchievementsComponent } from '../../features/about-page/achievements/achievements.component';
import { ProcessComponent } from '../../features/about-page/process/process.component';
import { CTAComponent } from '../../features/cta/cta.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-portfolio-page',
  standalone: true,
  imports: [
    CommonModule,
    PortfolioHeroComponent,
    PortfolioFilterComponent,
    ProjectsGridComponent,
    ProjectShowcaseComponent,
    ProjectGalleryComponent,
    TechStackComponent,
    TestimonialsComponent,
    AchievementsComponent,
    ProcessComponent,
    CTAComponent,
    ContactComponent
  ],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css']
})
export class PortfolioPageComponent implements OnInit {
  ngOnInit() {
    window.scrollTo(0, 0);
  }
}
