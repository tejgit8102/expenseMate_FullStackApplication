import { Routes } from '@angular/router';

// Auth
import { LoginComponent } from './component/auth/login/login.component';
import { RegisterComponent } from './component/auth/register/register.component';
import { ForgotPasswordComponent } from './component/auth/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './component/auth/reset-password/reset-password.component';

// Dashboard
import { DashboardComponent } from './component/dashboard/dashboard.component';

// Expense
import { ExpenseListComponent } from './component/expense/expense-list/expense-list.component';
import { ExpenseAddComponent } from './component/expense/expense-add/expense-add.component';
import { ExpenseDetailComponent } from './component/expense/expense-detail/expense-detail.component';

// Income
import { IncomeListComponent } from './component/income/income-list/income-list.component';
import { IncomeAddComponent } from './component/income/income-add/income-add.component';

// Reports
import { ReportsComponent } from './component/reports/reports.component';

// Budget
import { BudgetComponent } from './component/budget/budget.component';

// Profile
import { ProfileComponent } from './component/profile/profile.component';

// Error
import { NotFoundComponent } from './component/error/not-found/not-found.component';
import { UnauthorizedComponent } from './component/error/unauthorized/unauthorized.component';

// Website
import { HomeComponent } from './component/website/home/home.component';
// V V V V THIS SECTION HAS BEEN UPDATED V V V V
import { SupportComponent } from './component/website/support/support.component'; // Changed from HelpComponent
import { FeedbackComponent } from './component/website/feedback/feedback.component';
// ^ ^ ^ ^ THIS SECTION HAS BEEN UPDATED ^ ^ ^ ^

export const routes: Routes = [
  { path: '', component: HomeComponent },

  // Auth
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },

  // Dashboard
  { path: 'dashboard', component: DashboardComponent },

  // Expense
  { path: 'expenses', component: ExpenseListComponent },
  { path: 'expenses/add', component: ExpenseAddComponent },
  { path: 'expenses/:id', component: ExpenseDetailComponent },

  // Income
  { path: 'incomes', component: IncomeListComponent },
  { path: 'incomes/add', component: IncomeAddComponent },

  // Reports
  { path: 'reports', component: ReportsComponent },

  // Budget
  { path: 'budgets', component: BudgetComponent },

  // Profile
  { path: 'profile', component: ProfileComponent },

  // Admin (Lazy Loaded)
  {
    path: 'admin',
    loadChildren: () => import('./component/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },

  // Website
  // V V V V THIS LINE HAS BEEN UPDATED V V V V
  { path: 'support', component: SupportComponent }, // Changed from 'help' and HelpComponent
  // ^ ^ ^ ^ THIS LINE HAS BEEN UPDATED ^ ^ ^ ^
  { path: 'feedback', component: FeedbackComponent },

  // Errors
  { path: 'unauthorized', component: UnauthorizedComponent },
  { path: '**', component: NotFoundComponent }
];