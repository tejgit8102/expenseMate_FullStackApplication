import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { ExpenseService } from '../../service/expense.service';
import { IncomeService } from '../../service/income.service';
import { User } from '../../model/user.model';
import { Expense, ExpenseStats } from '../../model/expense.model';
import { Income, IncomeStats } from '../../model/income.model';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  recentExpenses: Expense[] = [];
  recentIncomes: Income[] = [];
  expenseStats: ExpenseStats | null = null;
  incomeStats: IncomeStats | null = null;
  isLoading = true;

  constructor(
    private authService: AuthService,
    private expenseService: ExpenseService,
    private incomeService: IncomeService
  ) {}

  ngOnInit() {
    this.loadUserData();
    this.loadDashboardData();
  }

  loadUserData() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  loadDashboardData() {
    this.isLoading = true;
    
    // Load recent expenses
    this.expenseService.getExpenses().subscribe({
      next: (expenses) => {
        this.recentExpenses = expenses.slice(0, 5);
      },
      error: (error) => {
        console.error('Error loading expenses:', error);
      }
    });

    // Load recent incomes
    this.incomeService.getIncomes().subscribe({
      next: (incomes) => {
        this.recentIncomes = incomes.slice(0, 5);
      },
      error: (error) => {
        console.error('Error loading incomes:', error);
      }
    });

    // Load expense stats
    this.expenseService.getMonthlyStats().subscribe({
      next: (stats) => {
        this.expenseStats = stats;
      },
      error: (error) => {
        console.error('Error loading expense stats:', error);
      }
    });

    // Load income stats
    this.incomeService.getMonthlyStats().subscribe({
      next: (stats) => {
        this.incomeStats = stats;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading income stats:', error);
        this.isLoading = false;
      }
    });
  }

  getTotalBalance(): number {
    const totalIncome = this.incomeStats?.totalAmount || 0;
    const totalExpense = this.expenseStats?.totalAmount || 0;
    return totalIncome - totalExpense;
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  getTotalIncome(): number {
    return this.incomeStats?.totalAmount || 0;
  }

  getTotalExpenses(): number {
    return this.expenseStats?.totalAmount || 0;
  }

  getIncomeTrend(): number {
    return this.incomeStats?.trend || 0;
  }

  getExpenseTrend(): number {
    return this.expenseStats?.trend || 0;
  }

  getBalanceTrend(): number {
    const incomeTrend = this.getIncomeTrend();
    const expenseTrend = this.getExpenseTrend();
    return incomeTrend - expenseTrend;
  }

  getTrendIcon(trend: number): string {
    if (trend > 0) return '📈';
    if (trend < 0) return '📉';
    return '➡️';
  }

  getTrendClass(trend: number): string {
    if (trend > 0) return 'positive';
    if (trend < 0) return 'negative';
    return 'neutral';
  }

  getCategoryIcon(categoryName: string): string {
    const icons: { [key: string]: string } = {
      'Food': '🍽️',
      'Transportation': '🚗',
      'Entertainment': '🎬',
      'Shopping': '🛍️',
      'Healthcare': '🏥',
      'Education': '📚',
      'Utilities': '⚡',
      'Housing': '🏠',
      'Travel': '✈️',
      'Other': '📦'
    };
    return icons[categoryName] || '📦';
  }

  getSourceIcon(source: string): string {
    const icons: { [key: string]: string } = {
      'Salary': '💼',
      'Freelance': '💻',
      'Investment': '📈',
      'Business': '🏢',
      'Other': '💰'
    };
    return icons[source] || '💰';
  }

  getQuickActions() {
    return [
      {
        title: 'Add Expense',
        description: 'Record a new expense',
        icon: '💸',
        route: '/expense/add',
        color: 'error'
      },
      {
        title: 'Add Income',
        description: 'Record new income',
        icon: '💰',
        route: '/income/add',
        color: 'success'
      },
      {
        title: 'View Budget',
        description: 'Check your budget',
        icon: '📊',
        route: '/budget',
        color: 'info'
      },
      {
        title: 'Generate Report',
        description: 'View financial reports',
        icon: '📈',
        route: '/reports',
        color: 'warning'
      }
    ];
  }

  getFinancialInsights() {
    const balance = this.getTotalBalance();
    const totalIncome = this.getTotalIncome();
    const totalExpenses = this.getTotalExpenses();
    
    const insights = [];
    
    if (balance > 0) {
      insights.push({
        type: 'success',
        icon: '✅',
        title: 'Great Job!',
        message: `You have a positive balance of ${this.formatCurrency(balance)}`
      });
    } else if (balance < 0) {
      insights.push({
        type: 'warning',
        icon: '⚠️',
        title: 'Over Budget',
        message: `You're over budget by ${this.formatCurrency(Math.abs(balance))}`
      });
    }
    
    if (totalExpenses > totalIncome * 0.8) {
      insights.push({
        type: 'info',
        icon: '💡',
        title: 'Spending Alert',
        message: 'You\'re spending more than 80% of your income'
      });
    }
    
    return insights;
  }
}
