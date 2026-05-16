import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team-grid.component.html',
  styleUrls: ['./team-grid.component.css']
})
export class TeamGridComponent {
  members = [
    { name: 'Elena Rossi', role: 'Lead Frontend Engineer', tech: ['Angular', 'RxJS', 'WebGL'], image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300' },
    { name: 'David Park', role: 'Backend Architect', tech: ['Node.js', 'Go', 'PostgreSQL'], image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300' },
    { name: 'Aisha Gupta', role: 'AI / ML Engineer', tech: ['Python', 'TensorFlow', 'PyTorch'], image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=300' },
    { name: 'Jordan Smyth', role: 'DevOps Engineer', tech: ['Kubernetes', 'AWS', 'Terraform'], image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=300' },
    { name: 'Sofia Mendez', role: 'Product Designer', tech: ['Figma', 'Prototyping', 'Design Systems'], image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300' },
    { name: 'Liam Wilson', role: 'Security Specialist', tech: ['Pen-Testing', 'Auth0', 'Encryption'], image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300' },
    { name: 'Chloe Wang', role: 'Mobile Developer', tech: ['Flutter', 'Swift', 'Kotlin'], image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=300' },
    { name: 'Tom Hardy', role: 'SaaS Consultant', tech: ['Business Logic', 'Architecture', 'Scaling'], image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300' }
  ];
}
