import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  features = [
    {
      icon: '💳',
      title: 'Seamless Tracking',
      description: 'Quickly add expenses and income. Our intuitive interface makes data entry a breeze, so you stay consistently updated.',
      highlight: 'Smart Suggestions'
    },
    {
      icon: '📊',
      title: 'Dynamic Charts',
      description: 'Visualize your spending habits with interactive charts. Understand your financial patterns like never before.',
      highlight: 'Real-time Analytics'
    },
    {
      icon: '💰',
      title: 'Smart Budgeting',
      description: 'Set monthly budgets for different categories and get alerts, helping you stay on track with your financial goals.',
      highlight: 'Auto Alerts'
    }
  ];

  whyUs = [
    {
      icon: '⚡',
      title: 'Fast & Responsive',
      description: 'Enjoy a buttery-smooth experience on any device. Our modern interface loads instantly and works flawlessly everywhere.',
      metrics: [
        { value: '< 1s', label: 'Load Time' },
        { value: '99.9%', label: 'Uptime' }
      ]
    },
    {
      icon: '🛡️',
      title: 'Secure & Reliable',
      description: 'Your financial data is protected with enterprise-grade security, ensuring your information is safe and the service is always available.',
      metrics: [
        { value: '256-bit', label: 'Encryption' },
        { value: 'SOC 2', label: 'Compliant' }
      ]
    },
    {
      icon: '🚀',
      title: 'Always Improving',
      description: 'We constantly deliver new features and improvements seamlessly, without ever interrupting your experience.',
      metrics: [
        { value: 'Weekly', label: 'Updates' },
        { value: '24/7', label: 'Support' }
      ]
    },
    {
      icon: '🏗️',
      title: 'Built to Last',
      description: 'Our robust architecture ensures your data is handled efficiently and the platform is stable and scalable for the future.',
      metrics: [
        { value: '10M+', label: 'Users' },
        { value: '99.9%', label: 'Reliability' }
      ]
    }
  ];

  constructor() { }
}
