import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TechHeroComponent } from '../../features/tech-page/tech-hero/tech-hero.component';
import { TechOverviewComponent } from '../../features/tech-page/tech-overview/tech-overview.component';
import { TechStackSectionComponent } from '../../features/tech-page/tech-stack-section/tech-stack-section.component';
import { TechStatsComponent } from '../../features/tech-page/tech-stats/tech-stats.component';
import { FAQComponent } from '../../features/tech-page/faq/faq.component';
import { ProcessComponent } from '../../features/about-page/process/process.component';
import { CTAComponent } from '../../features/cta/cta.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-technologies-page',
  standalone: true,
  imports: [
    CommonModule,
    TechHeroComponent,
    TechOverviewComponent,
    TechStackSectionComponent,
    TechStatsComponent,
    FAQComponent,
    ProcessComponent,
    CTAComponent,
    ContactComponent
  ],
  templateUrl: './technologies.component.html',
  styleUrls: ['./technologies.component.css']
})
export class TechnologiesPageComponent implements OnInit {
  ngOnInit() {
    window.scrollTo(0, 0);
  }
}
