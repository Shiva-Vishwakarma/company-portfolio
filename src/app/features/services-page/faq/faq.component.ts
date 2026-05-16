import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {
  openIndex = signal<number | null>(0);

  faqs = [
    { question: 'What is your typical project timeline?', answer: 'Timelines vary by complexity. A standard MVP typically takes 8-12 weeks, while large-scale enterprise solutions can span 6+ months.' },
    { question: 'Do you offer post-deployment support?', answer: 'Yes, we provide 24/7 maintenance and support packages to ensure your digital ecosystem remains performant and secure.' },
    { question: 'Which cloud providers do you work with?', answer: 'We are certified partners with AWS, Microsoft Azure, and Google Cloud Platform, allowing us to build the best infrastructure for your needs.' },
    { question: 'How do you ensure data security?', answer: 'We follow industry-leading security protocols, including end-to-end encryption, regular penetration testing, and SOC2 compliance standards.' }
  ];

  toggleFaq(index: number) {
    this.openIndex.set(this.openIndex() === index ? null : index);
  }
}
