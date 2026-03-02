import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './admin-dashboard.component.html',
    styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
    user: User | null = null;

    stats = [
        { label: 'Total Events', value: '42', icon: '📋', trend: '+8 this month' },
        { label: 'Pending Approvals', value: '7', icon: '⏳', trend: '3 urgent' },
        { label: 'Total Students', value: '2.3k', icon: '👥', trend: '+120 this week' },
        { label: 'Active Clubs', value: '18', icon: '🏛️', trend: '2 new requests' }
    ];

    recentEvents = [
        { title: 'Tech Innovators Summit', status: 'Approved', date: 'Mar 05, 2026', registrations: 156 },
        { title: 'Cultural Night 2026', status: 'Pending', date: 'Mar 12, 2026', registrations: 89 },
        { title: 'Startup Pitch Day', status: 'Approved', date: 'Mar 18, 2026', registrations: 67 },
        { title: 'Sports Fest 2026', status: 'Draft', date: 'Apr 01, 2026', registrations: 0 }
    ];

    quickActions = [
        { label: 'Create New Event', icon: '➕', description: 'Set up and publish a new campus event' },
        { label: 'Manage Clubs', icon: '🏛️', description: 'Review and approve club registrations' },
        { label: 'View Analytics', icon: '📊', description: 'Engagement reports and insights' },
        { label: 'Send Announcement', icon: '📢', description: 'Notify all students or specific clubs' }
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

    getStatusClass(status: string): string {
        switch (status.toLowerCase()) {
            case 'approved': return 'status-approved';
            case 'pending': return 'status-pending';
            case 'draft': return 'status-draft';
            default: return '';
        }
    }
}
