import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
    selector: 'app-student-dashboard',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './student-dashboard.component.html',
    styleUrl: './student-dashboard.component.css'
})
export class StudentDashboardComponent implements OnInit {
    user: User | null = null;

    stats = [
        { label: 'Registered Events', value: '5', icon: '🎫', trend: '+2 this week' },
        { label: 'Upcoming Events', value: '3', icon: '📅', trend: 'Next: Tomorrow' },
        { label: 'Clubs Joined', value: '4', icon: '🏛️', trend: '1 pending invite' }
    ];

    recentActivity = [
        { action: 'Registered for', event: 'Tech Innovators Summit', time: '2 hours ago', icon: '✅' },
        { action: 'Bookmarked', event: 'Cultural Night 2026', time: '5 hours ago', icon: '🔖' },
        { action: 'Joined club', event: 'Coding Ninjas', time: '1 day ago', icon: '🤝' },
        { action: 'Attended', event: 'AI Workshop', time: '3 days ago', icon: '🎓' },
        { action: 'Registered for', event: 'Startup Pitch Day', time: '1 week ago', icon: '✅' }
    ];

    upcomingEvents = [
        { title: 'Tech Innovators Summit', date: 'Mar 05, 2026', time: '10:00 AM', tag: 'Technology' },
        { title: 'Cultural Night 2026', date: 'Mar 12, 2026', time: '06:30 PM', tag: 'Cultural' },
        { title: 'Startup Pitch Day', date: 'Mar 18, 2026', time: '02:00 PM', tag: 'Business' }
    ];

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.user = this.authService.getCurrentUser();
    }

    logout(): void {
        this.authService.logout();
    }
}
