import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-clubs',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './clubs.component.html',
    styleUrl: './clubs.component.css'
})
export class ClubsComponent {
    selectedCategory = 'All';

    categories = ['All', 'Technical', 'Cultural', 'Sports', 'Social', 'Academic'];

    clubs = [
        {
            name: 'Coding Ninjas',
            description: 'A community of passionate programmers who love to code, collaborate, and compete in hackathons.',
            category: 'Technical',
            members: 245,
            icon: '💻',
            color: '#6366f1',
            events: 12,
            founded: '2021'
        },
        {
            name: 'Dramatics Society',
            description: 'Theatre enthusiasts performing plays, street theatre, and organizing annual drama festival.',
            category: 'Cultural',
            members: 89,
            icon: '🎭',
            color: '#ec4899',
            events: 8,
            founded: '2019'
        },
        {
            name: 'Robotics Club',
            description: 'Building robots, drones, and automated systems. Winners of National Robotics Championship 2025.',
            category: 'Technical',
            members: 156,
            icon: '🤖',
            color: '#10b981',
            events: 15,
            founded: '2020'
        },
        {
            name: 'Photography Club',
            description: 'Capture the world through your lens. Weekly photo walks, editing workshops, and exhibitions.',
            category: 'Cultural',
            members: 120,
            icon: '📸',
            color: '#f59e0b',
            events: 6,
            founded: '2018'
        },
        {
            name: 'Startup Incubator',
            description: 'Nurturing student entrepreneurs with mentorship, funding connections, and pitch practice.',
            category: 'Academic',
            members: 67,
            icon: '🚀',
            color: '#ef4444',
            events: 10,
            founded: '2022'
        },
        {
            name: 'Cricket Club',
            description: 'Training, tournaments, and inter-college competitions. Open to all skill levels.',
            category: 'Sports',
            members: 180,
            icon: '🏏',
            color: '#14b8a6',
            events: 20,
            founded: '2017'
        },
        {
            name: 'Music Society',
            description: 'From classical to contemporary — jam sessions, open mics, and concert performances.',
            category: 'Cultural',
            members: 134,
            icon: '🎵',
            color: '#8b5cf6',
            events: 14,
            founded: '2018'
        },
        {
            name: 'Social Impact Club',
            description: 'Driving change through community service, awareness campaigns, and sustainability initiatives.',
            category: 'Social',
            members: 98,
            icon: '🌍',
            color: '#22c55e',
            events: 9,
            founded: '2021'
        },
        {
            name: 'AI Research Group',
            description: 'Exploring the frontiers of artificial intelligence through research papers, projects, and seminars.',
            category: 'Academic',
            members: 45,
            icon: '🧠',
            color: '#3b82f6',
            events: 7,
            founded: '2023'
        },
        {
            name: 'Fitness & Wellness',
            description: 'Yoga sessions, gym meetups, marathon training, and mental health awareness programs.',
            category: 'Sports',
            members: 210,
            icon: '💪',
            color: '#f97316',
            events: 18,
            founded: '2020'
        },
        {
            name: 'Debate Society',
            description: 'Sharpening critical thinking through competitive debating, MUNs, and public speaking workshops.',
            category: 'Academic',
            members: 76,
            icon: '🎤',
            color: '#a855f7',
            events: 11,
            founded: '2019'
        },
        {
            name: 'Volunteer Corps',
            description: 'Organizing campus clean-ups, blood drives, and community outreach programs.',
            category: 'Social',
            members: 150,
            icon: '🤝',
            color: '#06b6d4',
            events: 16,
            founded: '2018'
        }
    ];

    get filteredClubs() {
        if (this.selectedCategory === 'All') return this.clubs;
        return this.clubs.filter(c => c.category === this.selectedCategory);
    }

    selectCategory(cat: string) {
        this.selectedCategory = cat;
    }
}
