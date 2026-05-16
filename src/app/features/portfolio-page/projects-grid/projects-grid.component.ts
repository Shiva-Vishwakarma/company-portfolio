import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects-grid.component.html',
  styleUrls: ['./projects-grid.component.css']
})
export class ProjectsGridComponent {
  projects = [
    {
      title: 'Quantum Banking Ecosystem',
      category: 'FinTech / SaaS',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      tech: ['Angular 18', 'Node.js', 'AWS']
    },
    {
      title: 'Neural Vision AI',
      category: 'AI / Machine Learning',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&q=80&w=800',
      tech: ['Python', 'TensorFlow', 'React']
    },
    {
      title: 'CloudScale Infrastructure',
      category: 'Cloud Systems',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
      tech: ['Kubernetes', 'Terraform', 'Go']
    },
    {
      title: 'OmniHealth Mobile',
      category: 'Mobile Apps',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
      tech: ['Flutter', 'Firebase']
    },
    {
      title: 'CyberShield Enterprise',
      category: 'Cybersecurity',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
      tech: ['Rust', 'Elastic Stack']
    }
  ];
}
