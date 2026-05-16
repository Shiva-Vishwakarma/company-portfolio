import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  services = [
    {
      title: 'Web Development',
      icon: '🌐',
      description: 'Crafting high-performance, scalable web applications using the latest modern frameworks.',
      features: ['Angular & React', 'Microservices', 'Progressive Web Apps']
    },
    {
      title: 'AI Solutions',
      icon: '🧠',
      description: 'Implementing intelligent automation and predictive analytics to optimize business processes.',
      features: ['Machine Learning', 'Natural Language Processing', 'Computer Vision']
    },
    {
      title: 'Mobile App Development',
      icon: '📱',
      description: 'Building native and cross-platform mobile experiences that users love.',
      features: ['iOS & Android', 'Flutter & React Native', 'Mobile UI/UX']
    },
    {
      title: 'Cloud Services',
      icon: '☁️',
      description: 'Modernizing infrastructure with secure, scalable cloud architecture and migration.',
      features: ['AWS / Azure / GCP', 'Cloud Migration', 'Serverless Architecture']
    },
    {
      title: 'Cybersecurity',
      icon: '🛡️',
      description: 'Protecting your digital assets with advanced threat detection and security protocols.',
      features: ['Penetration Testing', 'Security Audit', 'Identity Management']
    },
    {
      title: 'UI/UX Design',
      icon: '🎨',
      description: 'Designing intuitive, immersive user journeys that drive engagement and conversion.',
      features: ['User Research', 'Interactive Prototyping', 'Visual Design']
    },
    {
      title: 'DevOps & Automation',
      icon: '⚙️',
      description: 'Streamlining development lifecycles with continuous integration and deployment.',
      features: ['CI/CD Pipelines', 'Infrastructure as Code', 'Kubernetes']
    },
    {
      title: 'SaaS Development',
      icon: '🚀',
      description: 'Building robust multi-tenant software platforms for global scale.',
      features: ['Subscription Management', 'Multi-tenant Architecture', 'API First Design']
    },
    {
      title: 'Digital Transformation',
      icon: '💎',
      description: 'Helping enterprises evolve with modern technology strategies and roadmaps.',
      features: ['Legacy Modernization', 'Agile Consulting', 'Strategy Planning']
    }
  ];
}
