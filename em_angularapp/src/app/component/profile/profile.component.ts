import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  profileForm: FormGroup;
  profileImage: string | null = null;
  currentUser: any = {
    name: 'John Doe',
    email: 'john@example.com'
  };
  memberSince = 'Jan 2024';
  totalTransactions = 156;
  totalIncome = '$12,450';
  totalExpenses = '$8,920';
  daysActive = 45;

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      name: ['John Doe', [Validators.required, Validators.minLength(2)]],
      email: ['john@example.com', [Validators.required, Validators.email]],
      phone: ['+1 (555) 123-4567', [Validators.pattern(/^[\+]?[1-9][\d]{0,15}$/)]],
      currency: ['USD'],
      timezone: ['America/New_York'],
      emailNotifications: [true],
      budgetAlerts: [true]
    });
  }

  getUserInitials(): string {
    const name = this.currentUser?.name || 'User';
    return name.split(' ').map((n: string) => n[0]).join('').toUpperCase();
  }

  getFieldError(fieldName: string): string | null {
    const field = this.profileForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${fieldName} is required`;
      }
      if (field.errors['email']) {
        return 'Please enter a valid email address';
      }
      if (field.errors['minlength']) {
        return `${fieldName} must be at least ${field.errors['minlength'].requiredLength} characters`;
      }
      if (field.errors['pattern']) {
        return 'Please enter a valid phone number';
      }
    }
    return null;
  }

  changeProfileImage() {
    console.log('Changing profile image...');
  }

  saveProfile() {
    if (this.profileForm.valid) {
      console.log('Saving profile:', this.profileForm.value);
    } else {
      this.profileForm.markAllAsTouched();
    }
  }

  changePassword() {
    console.log('Changing password...');
  }

  enableTwoFactor() {
    console.log('Enabling two-factor authentication...');
  }
}
