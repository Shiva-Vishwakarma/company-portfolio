import { Component, HostListener, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isScrolled = signal<boolean>(false);
  activeSection = signal<string>('home');
  isMobileMenuOpen = signal<boolean>(false);
  scrollProgress = signal<number>(0);

  ngOnInit() {
    this.setupIntersectionObserver();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    this.scrollProgress.set((winScroll / height) * 100);
    this.isScrolled.set(winScroll > 50);
  }

  setupIntersectionObserver() {
    const options = { threshold: 0.4 };
    const observer = new IntersectionObserver((entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          this.activeSection.set(entry.target.id);
        }
      });
    }, options);

    document.querySelectorAll('section').forEach((section: Element) => observer.observe(section));
  }
}
