import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tech-stack',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tech-stack.component.html',
  styleUrls: ['./tech-stack.component.css']
})
export class TechStackComponent {
  techCategories = [
    {
      name: 'Frontend & UI',
      items: [
        { name: 'Angular', icon: '🅰️' },
        { name: 'React', icon: '⚛️' },
        { name: 'TypeScript', icon: '🟦' },
        { name: 'Three.js', icon: '🧊' }
      ]
    },
    {
      name: 'Backend & Data',
      items: [
        { name: 'Node.js', icon: '🟢' },
        { name: 'Python', icon: '🐍' },
        { name: 'PostgreSQL', icon: '🐘' },
        { name: 'GraphQL', icon: '⚙️' }
      ]
    }
  ];

  allTechLogos = ['AWS', 'AZURE', 'DOCKER', 'KUBERNETES', 'TERRAFORM', 'JENKINS', 'REDIS', 'ELASTIC'];
}
