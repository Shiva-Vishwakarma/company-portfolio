import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-leadership-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leadership-section.component.html',
  styleUrls: ['./leadership-section.component.css']
})
export class LeadershipSectionComponent {
  leaders = [
    {
      name: 'Alex Sterling',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
      bio: 'Visionary architect with 15+ years in global tech transformation and enterprise AI systems.',
      tags: ['Strategy', 'AI Architecture', 'Venture Scaling']
    },
    {
      name: 'Sarah Chen',
      role: 'Chief Technology Officer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300',
      bio: 'Leading our core engineering with a focus on high-scale distributed systems and cloud security.',
      tags: ['Cloud Computing', 'Rust', 'Kubernetes']
    },
    {
      name: 'Marcus Thorne',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
      bio: 'Award-winning designer dedicated to crafting world-class cinematic digital experiences.',
      tags: ['UI/UX', 'Product Design', 'Visual Branding']
    }
  ];
}
