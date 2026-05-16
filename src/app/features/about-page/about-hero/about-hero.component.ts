import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-hero.component.html',
  styleUrls: ['./about-hero.component.css']
})
export class AboutHeroComponent {
  mouseX = signal(0);
  mouseY = signal(0);

  onMouseMove(event: MouseEvent) {
    this.mouseX.set(event.clientX);
    this.mouseY.set(event.clientY);
  }
}
