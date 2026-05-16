import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {
  stats = [
    { label: 'Years of Innovation', value: 12, suffix: '+' },
    { label: 'Global Partners', value: 250, suffix: '+' },
    { label: 'Projects Delivered', value: 1500, suffix: '+' },
    { label: 'AI Models Deployed', value: 85, suffix: '' }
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
