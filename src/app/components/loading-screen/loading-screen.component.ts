import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-screen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loading-screen.component.html',
  styleUrls: ['./loading-screen.component.css']
})
export class LoadingScreenComponent implements OnInit {
  isLoading = signal(true);
  progress = signal(0);
  statusText = signal('Initializing Systems');

  private statuses = [
    'Establishing Secure Connection',
    'Loading Cloud Assets',
    'Initializing AI Modules',
    'Configuring Digital Ecosystem',
    'Finalizing Environment'
  ];

  ngOnInit() {
    this.startLoading();
  }

  private startLoading() {
    let currentStep = 0;
    const interval = setInterval(() => {
      this.progress.update(p => {
        const next = p + Math.floor(Math.random() * 15) + 1;
        
        if (next >= 20 && next < 40) this.statusText.set(this.statuses[0]);
        if (next >= 40 && next < 60) this.statusText.set(this.statuses[1]);
        if (next >= 60 && next < 80) this.statusText.set(this.statuses[2]);
        if (next >= 80 && next < 100) this.statusText.set(this.statuses[3]);

        if (next >= 100) {
          clearInterval(interval);
          this.statusText.set(this.statuses[4]);
          setTimeout(() => this.isLoading.set(false), 800);
          return 100;
        }
        return next;
      });
    }, 250);
  }
}
