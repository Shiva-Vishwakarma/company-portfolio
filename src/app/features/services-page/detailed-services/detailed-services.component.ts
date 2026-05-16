import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detailed-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detailed-services.component.html',
  styleUrls: ['./detailed-services.component.css']
})
export class DetailedServicesComponent {
  detailedServices = [
    {
      category: 'Engineering',
      title: 'Web Development',
      icon: '🌐',
      description: 'We build high-performance, accessible, and scalable web applications that deliver exceptional user experiences.',
      items: ['Custom React/Angular Apps', 'E-commerce Platforms', 'Progressive Web Apps (PWA)', 'API Design & Integration', 'CMS Development']
    },
    {
      category: 'Innovation',
      title: 'AI & Automation',
      icon: '🧠',
      description: 'Transform your business processes with custom AI solutions, machine learning models, and intelligent automation.',
      items: ['Predictive Analytics', 'Natural Language Processing', 'Computer Vision Systems', 'Workflow Automation', 'AI Strategy Consulting']
    },
    {
      category: 'Security',
      title: 'Cybersecurity',
      icon: '🛡️',
      description: 'Protect your enterprise with robust security architectures, continuous monitoring, and proactive threat prevention.',
      items: ['Security Audits', 'Penetration Testing', 'Cloud Security', 'Data Encryption', 'Incident Response']
    },
    {
      category: 'Infrastructure',
      title: 'Cloud & DevOps',
      icon: '☁️',
      description: 'Accelerate your deployment cycles and scale your infrastructure with modern cloud-native practices.',
      items: ['AWS/Azure/GCP Setup', 'Kubernetes Orchestration', 'CI/CD Pipeline Automation', 'Infrastructure as Code', 'Serverless Architecture']
    }
  ];
}
