import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects = [
    {
      title: 'Global Fintech Ecosystem',
      client: 'MetaBank Corp',
      category: 'Fintech / Cloud',
      description: 'A revolutionary banking infrastructure handling millions of transactions with AI-driven fraud detection.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
      tags: ['Angular', 'AWS', 'Python AI']
    },
    {
      title: 'Next-Gen Health Monitoring',
      client: 'BioCore Systems',
      category: 'Healthtech / IoT',
      description: 'Real-time patient monitoring platform integrating with smart wearables for predictive care.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      tags: ['React Native', 'Node.js', 'MQTT']
    },
    {
      title: 'Smart Logistics Hub',
      client: 'LogiGlobal Inc',
      category: 'Supply Chain / AI',
      description: 'Automated warehouse management system utilizing computer vision for inventory tracking.',
      image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800',
      tags: ['TensorFlow', 'Angular', 'Go']
    },
    {
      title: 'EduStream Platform',
      client: 'Global Learning',
      category: 'EdTech / SaaS',
      description: 'An interactive e-learning platform with multi-tenant architecture and real-time streaming.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      tags: ['NestJS', 'PostgreSQL', 'WebRTC']
    }
  ];
}
