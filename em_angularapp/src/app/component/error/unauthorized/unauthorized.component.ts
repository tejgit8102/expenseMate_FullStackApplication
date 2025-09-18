import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-unauthorized',
  imports: [CommonModule, RouterModule],
  templateUrl: './unauthorized.component.html',
  styleUrl: './unauthorized.component.css'
})
export class UnauthorizedComponent {
  constructor(private location: Location) {}

  goBack() {
    this.location.back();
  }

  goToDashboard() {
    // This would typically use Router.navigate(['/dashboard'])
    console.log('Navigate to dashboard');
  }

  signIn() {
    // This would typically use Router.navigate(['/auth/login'])
    console.log('Navigate to login');
  }
}
