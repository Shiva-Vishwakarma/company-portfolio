import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './achievements.component.html',
  styleUrls: ['./achievements.component.css']
})
export class AchievementsComponent {
  awards = [
    { year: '2024', title: 'IT Innovation Award', org: 'Global Tech Review' },
    { year: '2023', title: 'Best Cloud Strategy', org: 'Enterprise Excellence Awards' },
    { year: '2022', title: 'Security Leader 2022', org: 'Cyber Defense Magazine' },
    { year: '2021', title: 'Excellence in AI', org: 'Future of Tech Summit' }
  ];
}
