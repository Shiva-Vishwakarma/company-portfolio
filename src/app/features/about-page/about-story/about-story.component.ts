import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-story',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-story.component.html',
  styleUrls: ['./about-story.component.css']
})
export class AboutStoryComponent {
  timeline = [
    { year: '2012', title: 'The Genesis', description: 'Founded in Silicon Valley with a focus on web architecture.' },
    { year: '2015', title: 'Global Expansion', description: 'Opened offices in London and Singapore to serve international markets.' },
    { year: '2019', title: 'AI Revolution', description: 'Launched our dedicated AI & Machine Learning division.' },
    { year: '2023', title: 'Enterprise Leader', description: 'Recognized as #1 Innovation Partner by Global Tech Review.' }
  ];
}
