import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tech-stack-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tech-stack-section.component.html',
  styleUrls: ['./tech-stack-section.component.css']
})
export class TechStackSectionComponent {
  stacks = [
    {
      title: 'Frontend Mastery',
      items: [
        { name: 'Angular 18', level: 'Expert', icon: '🅰️' },
        { name: 'TypeScript', level: 'Expert', icon: '📘' },
        { name: 'React / Next.js', level: 'Advanced', icon: '⚛️' },
        { name: 'Vue.js', level: 'Advanced', icon: '🟢' },
        { name: 'Tailwind CSS', level: 'Expert', icon: '🌊' }
      ]
    },
    {
      title: 'Backend Engineering',
      items: [
        { name: 'Node.js', level: 'Expert', icon: '🟢' },
        { name: 'Python / Django', level: 'Expert', icon: '🐍' },
        { name: 'Go', level: 'Advanced', icon: '🔵' },
        { name: 'NestJS', level: 'Expert', icon: '🦁' },
        { name: 'GraphQL', level: 'Advanced', icon: '⚛️' }
      ]
    },
    {
      title: 'Infrastructure & AI',
      items: [
        { name: 'AWS / Azure', level: 'Expert', icon: '☁️' },
        { name: 'Kubernetes', level: 'Expert', icon: '☸️' },
        { name: 'TensorFlow', level: 'Advanced', icon: '🧠' },
        { name: 'Docker', level: 'Expert', icon: '🐳' },
        { name: 'OpenAI API', level: 'Expert', icon: '🤖' }
      ]
    }
  ];
}
