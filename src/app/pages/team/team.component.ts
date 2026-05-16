import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TeamHeroComponent } from '../../features/team-page/team-hero/team-hero.component';
import { LeadershipSectionComponent } from '../../features/team-page/leadership-section/leadership-section.component';
import { TeamGridComponent } from '../../features/team-page/team-grid/team-grid.component';
import { CultureGalleryComponent } from '../../features/team-page/culture-gallery/culture-gallery.component';
import { CareersSectionComponent } from '../../features/team-page/careers-section/careers-section.component';
import { TestimonialsComponent } from '../../features/testimonials/testimonials.component';
import { TechStackComponent } from '../../features/tech-stack/tech-stack.component';
import { ProcessComponent } from '../../features/about-page/process/process.component';
import { CTAComponent } from '../../features/cta/cta.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-team-page',
  standalone: true,
  imports: [
    CommonModule,
    TeamHeroComponent,
    LeadershipSectionComponent,
    TeamGridComponent,
    CultureGalleryComponent,
    CareersSectionComponent,
    TestimonialsComponent,
    TechStackComponent,
    ProcessComponent,
    CTAComponent,
    ContactComponent
  ],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamPageComponent implements OnInit {
  ngOnInit() {
    window.scrollTo(0, 0);
  }
}
