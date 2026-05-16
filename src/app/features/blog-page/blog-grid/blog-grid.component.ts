import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog-grid.component.html',
  styleUrls: ['./blog-grid.component.css']
})
export class BlogGridComponent {
  filters = ['All', 'Web Dev', 'AI & Automation', 'Cloud', 'Cybersecurity'];
  activeFilter = signal('All');

  posts = [
    {
      title: 'Angular 18: The Signal Era',
      category: 'Web Dev',
      excerpt: 'How fine-grained reactivity is changing the way we build high-performance web applications.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
      author: 'Alex Sterling',
      authorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
      readTime: '6 min read'
    },
    {
      title: 'Designing for Spatial UI',
      category: 'Web Dev',
      excerpt: 'Lessons learned from building 3D interfaces and immersive web experiences in 2026.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600',
      author: 'Marcus Thorne',
      authorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
      readTime: '8 min read'
    },
    {
      title: 'The Multi-Cloud Trap',
      category: 'Cloud',
      excerpt: 'Why complexity might be killing your speed, and how to simplify your infrastructure.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
      author: 'Sarah Chen',
      authorImg: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
      readTime: '10 min read'
    },
    {
      title: 'Generative AI Workflows',
      category: 'AI & Automation',
      excerpt: 'Integrating LLMs into your daily development cycle for maximum productivity.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=600',
      author: 'Aisha Gupta',
      authorImg: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=100',
      readTime: '5 min read'
    },
    {
      title: 'Securing the Edge',
      category: 'Cybersecurity',
      excerpt: 'New protocols for protecting decentralized applications in a post-quantum world.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600',
      author: 'Liam Wilson',
      authorImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100',
      readTime: '12 min read'
    },
    {
      title: 'Next-Gen SaaS Scaling',
      category: 'Cloud',
      excerpt: 'How we helped a fintech startup scale to 1M users using serverless architecture.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
      author: 'David Park',
      authorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
      readTime: '7 min read'
    }
  ];

  filteredPosts = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'All') return this.posts;
    return this.posts.filter(p => p.category === filter);
  });

  setFilter(f: string) {
    this.activeFilter.set(f);
  }
}
