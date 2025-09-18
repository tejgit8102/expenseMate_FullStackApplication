import { Routes } from '@angular/router';

// Import all the individual components that will be displayed as pages
// V V V V THIS LINE HAS BEEN UPDATED V V V V
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component'; 
// ^ ^ ^ ^ THIS LINE HAS BEEN UPDATED ^ ^ ^ ^
import { UserManagementComponent } from './user-management/user-management.component';
import { TransactionManagementComponent } from './transaction-management/transaction-management.component';
import { CategoryManagementComponent } from './category-management/category-management.component';

// This is a flat array of routes, since there is no shared layout component.
export const ADMIN_ROUTES: Routes = [
  // If a user navigates to just '/admin', redirect them to the dashboard by default.
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  
  // These paths are relative to '/admin'. So, this becomes '/admin/dashboard'.
  { path: 'dashboard', component: AdminDashboardComponent },
  
  // This becomes '/admin/users'
  { path: 'users', component: UserManagementComponent },
  
  // This becomes '/admin/transactions'
  { path: 'transactions', component: TransactionManagementComponent },
  
  // This becomes '/admin/categories'
  { path: 'categories', component: CategoryManagementComponent },
];