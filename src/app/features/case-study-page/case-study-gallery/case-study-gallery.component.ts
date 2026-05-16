import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-case-study-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './case-study-gallery.component.html',
  styleUrls: ['./case-study-gallery.component.css']
})
export class CaseStudyGalleryComponent {
  @Input() id: string | null = null;
  images = [
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=1200'
  ];
}
