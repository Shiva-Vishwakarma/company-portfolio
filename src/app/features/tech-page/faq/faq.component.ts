import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FAQComponent {
  faqs = [
    { q: 'What is your primary technology stack?', a: 'We specialize in Angular for frontend, Node.js and Python for backend, and AWS for cloud infrastructure. However, we adapt our stack based on project requirements.' },
    { q: 'Do you work with legacy systems?', a: 'Yes, we provide modernization services, helping companies migrate from monolithic legacy systems to modern, cloud-native microservices architectures.' },
    { q: 'How do you ensure system security?', a: 'We implement multi-layered security protocols, including end-to-end encryption, multi-factor authentication, and regular penetration testing.' },
    { q: 'Do you offer post-deployment support?', a: 'Absolutely. We provide comprehensive maintenance and scaling support to ensure your technology remains cutting-edge and performant.' }
  ];

  activeIdx = signal<number | null>(0);

  toggle(idx: number) {
    this.activeIdx.set(this.activeIdx() === idx ? null : idx);
  }
}
