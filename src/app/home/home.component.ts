import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [NgFor, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  name = 'Guruprasath';

  title = 'Campus Event Hub';
  tagline = 'Discover, organize, and experience every campus event in one place.';

  stats = [
    { label: 'Events this month', value: '24+' },
    { label: 'Active clubs', value: '18' },
    { label: 'Registered students', value: '2.3k+' }
  ];

  upcomingEvents = [
    {
      title: 'Tech Innovators Summit',
      date: 'Mar 05, 2026',
      time: '10:00 AM',
      location: 'Main Auditorium',
      tag: 'Technology'
    },
    {
      title: 'Cultural Night 2026',
      date: 'Mar 12, 2026',
      time: '06:30 PM',
      location: 'Open Air Theatre',
      tag: 'Cultural'
    },
    {
      title: 'Startup Pitch Day',
      date: 'Mar 18, 2026',
      time: '02:00 PM',
      location: 'Innovation Lab',
      tag: 'Entrepreneurship'
    }
  ];

  categories = ['Technical', 'Cultural', 'Sports', 'Workshops', 'Fests'];

}