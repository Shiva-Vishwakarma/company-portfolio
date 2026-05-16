import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-stats.component.html',
  styleUrls: ['./about-stats.component.css']
})
export class AboutStatsComponent implements OnInit {
  stats = [
    { label: 'Projects Completed', value: 1500, suffix: '+', icon: '🚀' },
    { label: 'Happy Clients', value: 250, suffix: '+', icon: '🤝' },
    { label: 'Countries Served', value: 35, suffix: '', icon: '🌍' },
    { label: 'Team Members', value: 120, suffix: '+', icon: '👥' },
    { label: 'Years Experience', value: 12, suffix: '', icon: '🏆' }
  ];

  animatedStats = signal<number[]>([]);

  ngOnInit() {
    this.animatedStats.set(this.stats.map(() => 0));
    this.startCounter();
  }

  startCounter() {
    this.stats.forEach((stat, index) => {
      let current = 0;
      const step = Math.ceil(stat.value / 50);
      const interval: any = setInterval(() => {
        current += step;
        if (current >= stat.value) {
          current = stat.value;
          clearInterval(interval);
        }
        this.animatedStats.update((vals: number[]) => {
          const newVals = [...vals];
          newVals[index] = current;
          return newVals;
        });
      }, 30);
    });
  }
}
