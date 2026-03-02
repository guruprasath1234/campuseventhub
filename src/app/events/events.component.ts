import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-events',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './events.component.html',
    styleUrl: './events.component.css'
})
export class EventsComponent {
    selectedCategory = 'All';

    categories = ['All', 'Technology', 'Cultural', 'Sports', 'Workshops', 'Fests', 'Business'];

    events = [
        {
            title: 'Tech Innovators Summit',
            description: 'A premier tech conference bringing together industry leaders, startups, and students for a day of innovation and networking.',
            date: 'Mar 05, 2026',
            time: '10:00 AM – 5:00 PM',
            location: 'Main Auditorium',
            tag: 'Technology',
            attendees: 156,
            image: '💻',
            featured: true
        },
        {
            title: 'Cultural Night 2026',
            description: 'An extravagant evening celebrating diversity through music, dance, drama, and art from around the world.',
            date: 'Mar 12, 2026',
            time: '06:30 PM – 10:00 PM',
            location: 'Open Air Theatre',
            tag: 'Cultural',
            attendees: 312,
            image: '🎭',
            featured: true
        },
        {
            title: 'Startup Pitch Day',
            description: 'Present your startup idea to a panel of investors and mentors. Win funding and mentorship for your venture.',
            date: 'Mar 18, 2026',
            time: '02:00 PM – 06:00 PM',
            location: 'Innovation Lab',
            tag: 'Business',
            attendees: 67,
            image: '🚀',
            featured: false
        },
        {
            title: 'Inter-College Cricket Tournament',
            description: 'Annual cricket tournament featuring 16 college teams competing for the championship trophy.',
            date: 'Mar 22, 2026',
            time: '08:00 AM – 06:00 PM',
            location: 'Sports Complex',
            tag: 'Sports',
            attendees: 240,
            image: '🏏',
            featured: false
        },
        {
            title: 'AI & Machine Learning Workshop',
            description: 'Hands-on workshop covering the latest in AI/ML. Build your first neural network in just 3 hours.',
            date: 'Mar 28, 2026',
            time: '10:00 AM – 01:00 PM',
            location: 'Computer Lab 3',
            tag: 'Workshops',
            attendees: 45,
            image: '🤖',
            featured: false
        },
        {
            title: 'Spring Fest 2026',
            description: 'The biggest annual college fest with concerts, competitions, food stalls, and celebrity performances.',
            date: 'Apr 05, 2026',
            time: 'All Day',
            location: 'Entire Campus',
            tag: 'Fests',
            attendees: 1200,
            image: '🎪',
            featured: true
        },
        {
            title: 'Photography Walk',
            description: 'Explore campus architecture and nature through the lens. Open to all skill levels with mentor guidance.',
            date: 'Apr 10, 2026',
            time: '06:00 AM – 09:00 AM',
            location: 'Campus Gardens',
            tag: 'Cultural',
            attendees: 30,
            image: '📸',
            featured: false
        },
        {
            title: 'Hackathon: Code for Good',
            description: '24-hour hackathon focused on building tech solutions for social impact. Teams of 2-4 welcome.',
            date: 'Apr 15, 2026',
            time: '09:00 AM (24hrs)',
            location: 'Innovation Hub',
            tag: 'Technology',
            attendees: 180,
            image: '⚡',
            featured: true
        }
    ];

    get filteredEvents() {
        if (this.selectedCategory === 'All') return this.events;
        return this.events.filter(e => e.tag === this.selectedCategory);
    }

    get featuredEvents() {
        return this.events.filter(e => e.featured);
    }

    selectCategory(cat: string) {
        this.selectedCategory = cat;
    }
}
