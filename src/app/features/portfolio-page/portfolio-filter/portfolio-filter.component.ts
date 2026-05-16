import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio-filter.component.html',
  styleUrls: ['./portfolio-filter.component.css']
})
export class PortfolioFilterComponent {
  categories = [
    'All Projects',
    'Web Applications',
    'Mobile Apps',
    'AI Solutions',
    'SaaS Platforms',
    'Cloud Systems'
  ];

  activeCategory = signal<string>('All Projects');

  setActiveCategory(cat: string) {
    this.activeCategory.set(cat);
  }
}
