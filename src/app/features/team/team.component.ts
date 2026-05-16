import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent {
  team = [
    { name: 'Sarah Jenkins', role: 'CEO & Founder', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { name: 'David Chen', role: 'CTO', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David' },
    { name: 'Elena Rodriguez', role: 'Head of AI', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena' },
    { name: 'Marcus Thorne', role: 'Design Director', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus' }
  ];
}
