import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
  // Mock data for demonstration
  totalUsers = 1250;
  activeUsers = 890;
  totalTransactions = 15420;
  systemUptime = 99.9;
  cpuUsage = 45;
  memoryUsage = 67;
  diskUsage = 23;
  networkUsage = 12;

  recentActivity = [
    {
      type: 'user',
      title: 'New user registered',
      description: 'John Doe joined the platform',
      timestamp: new Date(),
      status: 'success'
    },
    {
      type: 'transaction',
      title: 'Large transaction processed',
      description: '$5,000 expense recorded',
      timestamp: new Date(),
      status: 'warning'
    },
    {
      type: 'system',
      title: 'System backup completed',
      description: 'Daily backup successful',
      timestamp: new Date(),
      status: 'success'
    }
  ];

  systemAlerts = [
    {
      id: 1,
      type: 'warning',
      title: 'High CPU Usage',
      message: 'CPU usage is above 80%',
      timestamp: new Date()
    },
    {
      id: 2,
      type: 'info',
      title: 'Maintenance Scheduled',
      message: 'System maintenance in 2 hours',
      timestamp: new Date()
    }
  ];

  recentUsers = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'User',
      status: 'active',
      lastLogin: new Date()
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'Admin',
      status: 'active',
      lastLogin: new Date()
    }
  ];

  filteredLogs = [
    {
      level: 'info',
      message: 'User login successful',
      timestamp: new Date(),
      source: 'AuthService'
    },
    {
      level: 'warning',
      message: 'Failed login attempt',
      timestamp: new Date(),
      source: 'AuthService'
    }
  ];

  selectedLogLevel = '';

  refreshData() {
    console.log('Refreshing data...');
  }

  exportAdminReport() {
    console.log('Exporting admin report...');
  }

  viewAllActivity() {
    console.log('Viewing all activity...');
  }

  getActivityIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'user': '👤',
      'transaction': '💳',
      'system': '⚙️',
      'alert': '⚠️'
    };
    return icons[type] || '📊';
  }

  formatTime(timestamp: Date): string {
    return timestamp.toLocaleTimeString();
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }

  dismissAllAlerts() {
    console.log('Dismissing all alerts...');
  }

  getAlertTypeClass(type: string): string {
    return type.toLowerCase();
  }

  getAlertIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'warning': '⚠️',
      'error': '❌',
      'info': 'ℹ️',
      'success': '✅'
    };
    return icons[type] || '📊';
  }

  dismissAlert(id: number) {
    console.log('Dismissing alert:', id);
  }

  refreshPerformance() {
    console.log('Refreshing performance metrics...');
  }

  exportUsers() {
    console.log('Exporting users...');
  }

  getUserInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  getUserStatusClass(status: string): string {
    return status.toLowerCase();
  }

  viewUser(id: number) {
    console.log('Viewing user:', id);
  }

  editUser(id: number) {
    console.log('Editing user:', id);
  }

  filterLogs() {
    console.log('Filtering logs by level:', this.selectedLogLevel);
  }

  clearLogs() {
    console.log('Clearing logs...');
  }

  getLogIcon(level: string): string {
    const icons: { [key: string]: string } = {
      'info': 'ℹ️',
      'warning': '⚠️',
      'error': '❌',
      'debug': '🐛'
    };
    return icons[level] || '📊';
  }
}
