import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CaseStudyHeroComponent } from '../../features/case-study-page/case-study-hero/case-study-hero.component';
import { CaseStudyOverviewComponent } from '../../features/case-study-page/case-study-overview/case-study-overview.component';
import { CaseStudyChallengesComponent } from '../../features/case-study-page/case-study-challenges/case-study-challenges.component';
import { CaseStudyResultsComponent } from '../../features/case-study-page/case-study-results/case-study-results.component';
import { CaseStudyGalleryComponent } from '../../features/case-study-page/case-study-gallery/case-study-gallery.component';
import { TechStackComponent } from '../../features/tech-stack/tech-stack.component';
import { TestimonialsComponent } from '../../features/testimonials/testimonials.component';
import { ProcessComponent } from '../../features/about-page/process/process.component';
import { CTAComponent } from '../../features/cta/cta.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-case-study-page',
  standalone: true,
  imports: [
    CommonModule,
    CaseStudyHeroComponent,
    CaseStudyOverviewComponent,
    CaseStudyChallengesComponent,
    CaseStudyResultsComponent,
    CaseStudyGalleryComponent,
    TechStackComponent,
    TestimonialsComponent,
    ProcessComponent,
    CTAComponent,
    ContactComponent
  ],
  templateUrl: './case-study.component.html',
  styleUrls: ['./case-study.component.css']
})
export class CaseStudyPageComponent implements OnInit {
  projectId = signal<string | null>(null);

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    window.scrollTo(0, 0);
    this.route.paramMap.subscribe(params => {
      this.projectId.set(params.get('id'));
    });
  }
}
