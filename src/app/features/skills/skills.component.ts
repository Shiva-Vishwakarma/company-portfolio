import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="skills-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">My Expertise</h2>
          <div class="title-underline"></div>
        </div>
        
        <div class="skills-grid">
          <div *ngFor="let skill of skills" class="skill-card glass-card">
            <div class="skill-icon-wrapper">
              <div class="skill-icon">{{ skill.icon }}</div>
              <div class="icon-glow"></div>
            </div>
            <h3>{{ skill.title }}</h3>
            <p>{{ skill.description }}</p>
            <div class="skill-tags">
              <span *ngFor="let tag of skill.tags" class="skill-tag">{{ tag }}</span>
            </div>
            <div class="skill-progress">
              <div class="progress-bar" [style.width.%]="skill.level"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-section {
      position: relative;
    }
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }
    .skill-card {
      padding: 2.5rem;
      transition: var(--transition-medium);
      position: relative;
      overflow: hidden;
    }
    .skill-card:hover {
      transform: translateY(-10px);
      border-color: var(--accent-blue);
      background: rgba(255, 255, 255, 0.05);
    }
    .skill-icon-wrapper {
      position: relative;
      width: 60px;
      height: 60px;
      margin-bottom: 1.5rem;
    }
    .skill-icon {
      font-size: 2.5rem;
      position: relative;
      z-index: 2;
    }
    .icon-glow {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 100%;
      height: 100%;
      background: var(--accent-blue);
      filter: blur(20px);
      opacity: 0.3;
      z-index: 1;
    }
    .skill-card h3 {
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }
    .skill-card p {
      color: var(--text-secondary);
      font-size: 0.9rem;
      margin-bottom: 1.5rem;
    }
    .skill-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 2rem;
    }
    .skill-tag {
      font-size: 0.75rem;
      padding: 0.3rem 0.8rem;
      background: var(--glass-border);
      border-radius: 50px;
      color: var(--accent-cyan);
    }
    .skill-progress {
      height: 4px;
      background: var(--glass-border);
      border-radius: 2px;
      overflow: hidden;
    }
    .progress-bar {
      height: 100%;
      background: linear-gradient(to right, var(--accent-blue), var(--accent-purple));
      box-shadow: 0 0 10px var(--glow-blue);
    }
  `]
})
export class SkillsComponent {
  skills = [
    {
      title: 'Frontend Architecture',
      icon: '⚡',
      description: 'Building scalable, maintainable frontend structures with Angular and modern design patterns.',
      tags: ['Angular', 'TypeScript', 'RxJS', 'Signals'],
      level: 95
    },
    {
      title: 'Creative UI/UX',
      icon: '🎨',
      description: 'Crafting immersive digital experiences with focus on motion, aesthetics, and user journey.',
      tags: ['Figma', 'CSS Animations', 'Design Systems'],
      level: 90
    },
    {
      title: 'Full Stack Development',
      icon: '🚀',
      description: 'Developing end-to-end applications with robust backends and seamless API integrations.',
      tags: ['Node.js', 'NestJS', 'PostgreSQL', 'Docker'],
      level: 85
    },
    {
      title: 'Cloud & Performance',
      icon: '☁️',
      description: 'Optimizing web performance and deploying applications on modern cloud infrastructure.',
      tags: ['AWS', 'CI/CD', 'Web Vitals', 'SSR'],
      level: 80
    }
  ];
}
