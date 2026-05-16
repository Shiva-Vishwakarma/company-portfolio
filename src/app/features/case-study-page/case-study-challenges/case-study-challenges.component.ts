import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-case-study-challenges',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './case-study-challenges.component.html',
  styleUrls: ['./case-study-challenges.component.css']
})
export class CaseStudyChallengesComponent {
  @Input() id: string | null = null;
}
