import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogHeroComponent } from '../../features/blog-page/blog-hero/blog-hero.component';
import { FeaturedArticlesComponent } from '../../features/blog-page/featured-articles/featured-articles.component';
import { BlogGridComponent } from '../../features/blog-page/blog-grid/blog-grid.component';
import { NewsletterSectionComponent } from '../../features/blog-page/newsletter-section/newsletter-section.component';
import { FAQComponent } from '../../features/tech-page/faq/faq.component';
import { CTAComponent } from '../../features/cta/cta.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
  selector: 'app-blog-page',
  standalone: true,
  imports: [
    CommonModule,
    BlogHeroComponent,
    FeaturedArticlesComponent,
    BlogGridComponent,
    NewsletterSectionComponent,
    FAQComponent,
    CTAComponent,
    ContactComponent
  ],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogPageComponent implements OnInit {
  ngOnInit() {
    window.scrollTo(0, 0);
  }
}
