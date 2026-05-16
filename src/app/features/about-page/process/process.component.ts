import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-process',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './process.component.html',
  styleUrls: ['./process.component.css']
})
export class ProcessComponent {
  steps = [
    { title: 'Discovery', icon: '🔍', description: 'In-depth research into your business goals and technical needs.' },
    { title: 'Strategy', icon: '📐', description: 'Developing a comprehensive roadmap for architectural excellence.' },
    { title: 'Design', icon: '🎨', description: 'Crafting immersive user journeys and futuristic interfaces.' },
    { title: 'Engineering', icon: '⚙️', description: 'High-performance development using the latest tech stack.' },
    { title: 'Optimization', icon: '🚀', description: 'Rigorous testing and performance fine-tuning for scale.' },
    { title: 'Deployment', icon: '🌍', description: 'Seamless global launch and continuous ecosystem support.' }
  ];
}
