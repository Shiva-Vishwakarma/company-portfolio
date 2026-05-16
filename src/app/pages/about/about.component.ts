import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutHeroComponent } from '../../features/about-page/about-hero/about-hero.component';
import { AboutStoryComponent } from '../../features/about-page/about-story/about-story.component';
import { MissionVisionComponent } from '../../features/about-page/mission-vision/mission-vision.component';
import { AboutStatsComponent } from '../../features/about-page/about-stats/about-stats.component';
import { CoreValuesComponent } from '../../features/about-page/core-values/core-values.component';
import { TeamComponent } from '../../features/team/team.component';
import { CultureComponent } from '../../features/about-page/culture/culture.component';
import { TechStackComponent } from '../../features/tech-stack/tech-stack.component';
import { ProcessComponent } from '../../features/about-page/process/process.component';
import { AchievementsComponent } from '../../features/about-page/achievements/achievements.component';
import { TestimonialsComponent } from '../../features/testimonials/testimonials.component';
import { CTAComponent } from '../../features/cta/cta.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [
    CommonModule,
    AboutHeroComponent,
    AboutStoryComponent,
    MissionVisionComponent,
    AboutStatsComponent,
    CoreValuesComponent,
    TeamComponent,
    CultureComponent,
    TechStackComponent,
    ProcessComponent,
    AchievementsComponent,
    TestimonialsComponent,
    CTAComponent,
    ContactComponent
  ],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutPageComponent implements OnInit {
  ngOnInit() {
    window.scrollTo(0, 0);
  }
}
