import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './about.component.html',
    styleUrl: './about.component.css'
})
export class AboutComponent {
    teamMembers = [
        { name: 'Guruprasath', role: 'Founder & Lead Developer', icon: '👨‍💻', bio: 'Full-stack developer passionate about building tools that connect campus communities.' },
        { name: 'Dviya', role: 'UI/UX Designer', icon: '🎨', bio: 'Crafting intuitive experiences that make event discovery effortless.' },
        { name: 'Sujal', role: 'Backend Engineer', icon: '⚙️', bio: 'Building robust and scalable systems that power the platform.' },
        { name: 'Adhitya', role: 'Backend Engineer ', icon: '🤝', bio: 'Connecting clubs, students, and organizers to grow the ecosystem.' }
    ];

    milestones = [
        { year: '2024', title: 'Idea Born', description: 'The concept for CampusEventHub was conceived during a college hackathon.' },
        { year: '2025', title: 'Beta Launch', description: 'First beta version launched with 500 students across 3 colleges.' },
        { year: '2026', title: 'Full Launch', description: 'Platform expanded to 15+ colleges with 2,300+ active students.' },
        { year: 'Future', title: 'Going National', description: 'Plans to onboard 100+ colleges and introduce AI-powered event recommendations.' }
    ];

    values = [
        { icon: '🎯', title: 'Student-First', description: 'Every feature is designed with students\' real needs in mind.' },
        { icon: '🔓', title: 'Open & Inclusive', description: 'All students, clubs, and departments are welcome to participate.' },
        { icon: '⚡', title: 'Seamless Experience', description: 'Fast, intuitive, and beautiful — no learning curve required.' },
        { icon: '🌱', title: 'Community Growth', description: 'We believe strong campus communities create lasting impact.' },
        { icon: '🔒', title: 'Privacy & Security', description: 'Your data is protected with industry-standard security practices.' },
        { icon: '🚀', title: 'Always Improving', description: 'Regular updates based on student feedback and analytics.' }
    ];
}
