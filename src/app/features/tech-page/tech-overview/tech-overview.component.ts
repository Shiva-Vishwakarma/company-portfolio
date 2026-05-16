import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tech-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tech-overview.component.html',
  styleUrls: ['./tech-overview.component.css']
})
export class TechOverviewComponent {
  categories = [
    { icon: '🎨', name: 'Frontend', desc: 'Crafting pixel-perfect, interactive user interfaces with modern reactive frameworks.', tags: ['Angular', 'React', 'TypeScript'] },
    { icon: '⚙️', name: 'Backend', desc: 'Building high-performance, scalable server-side architectures and APIs.', tags: ['Node.js', 'Python', 'NestJS'] },
    { icon: '📱', name: 'Mobile', desc: 'Developing native and cross-platform mobile apps with seamless performance.', tags: ['Flutter', 'React Native', 'Swift'] },
    { icon: '🧠', name: 'AI & ML', desc: 'Integrating intelligent models for predictive analytics and natural language processing.', tags: ['TensorFlow', 'PyTorch', 'OpenAI'] },
    { icon: '☁️', name: 'Cloud & Ops', desc: 'Architecting resilient cloud-native infrastructure and automated pipelines.', tags: ['AWS', 'Kubernetes', 'Docker'] },
    { icon: '🛡️', name: 'Security', desc: 'Implementing enterprise-grade security standards and proactive monitoring.', tags: ['Auth0', 'Pen-Testing', 'Vault'] }
  ];
}
