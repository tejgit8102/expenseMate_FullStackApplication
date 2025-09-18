import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BudgetService } from '../../service/budget.service';
import { CategoryService } from '../../service/category.service';
import { Budget } from '../../model/budget.model';
import { Category } from '../../model/expense.model';

@Component({
  selector: 'app-budget',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './budget.component.html',
  styleUrl: './budget.component.css'
})
export class BudgetComponent implements OnInit {
  budgets: Budget[] = [];
  categories: Category[] = [];
  isLoading = true;
  errorMessage = '';
  currentYear = new Date().getFullYear();
  currentMonth = new Date().getMonth() + 1;
  selectedYear = this.currentYear;
  selectedMonth = this.currentMonth;
  budgetStats: any = {};

  constructor(
    private budgetService: BudgetService,
    private categoryService: CategoryService
  ) {}

  ngOnInit() {
    this.loadBudgets();
    this.loadCategories();
    this.loadBudgetStats();
  }

  loadBudgets() {
    this.isLoading = true;
    this.errorMessage = '';

    this.budgetService.getBudgets().subscribe({
      next: (budgets) => {
        this.budgets = budgets;
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to load budgets. Please try again.';
        console.error('Error loading budgets:', error);
      }
    });
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories.filter(cat => cat.type === 'EXPENSE');
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  loadBudgetStats() {
    this.budgetService.getBudgetStats().subscribe({
      next: (stats) => {
        this.budgetStats = stats;
      },
      error: (error) => {
        console.error('Error loading budget stats:', error);
      }
    });
  }

  onMonthChange() {
    this.loadBudgets();
  }

  deleteBudget(id: number) {
    if (confirm('Are you sure you want to delete this budget?')) {
      this.budgetService.deleteBudget(id).subscribe({
        next: () => {
          this.loadBudgets();
          this.loadBudgetStats();
        },
        error: (error) => {
          console.error('Error deleting budget:', error);
          alert('Failed to delete budget. Please try again.');
        }
      });
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  getPercentageUsed(budget: Budget): number {
    if (!budget.monthlyLimit || budget.monthlyLimit === 0) return 0;
    return (budget.spentAmount / budget.monthlyLimit) * 100;
  }

  getRemainingAmount(budget: Budget): number {
    return budget.monthlyLimit - budget.spentAmount;
  }

  isExceeded(budget: Budget): boolean {
    return budget.spentAmount > budget.monthlyLimit;
  }

  getStatusColor(budget: Budget): string {
    if (this.isExceeded(budget)) return '#e53e3e';
    const percentage = this.getPercentageUsed(budget);
    if (percentage >= 90) return '#f56565';
    if (percentage >= 75) return '#ed8936';
    return '#48bb78';
  }

  getMonthName(month: number): string {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months[month - 1];
  }

  goToCurrentMonth() {
    this.selectedYear = this.currentYear;
    this.selectedMonth = this.currentMonth;
    this.onMonthChange();
  }

  getSpendingPercentage(): number {
    if (!this.budgetStats.totalBudget || this.budgetStats.totalBudget === 0) return 0;
    return (this.budgetStats.totalSpent / this.budgetStats.totalBudget) * 100;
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

  getProgressClass(budget: Budget): string {
    const percentage = this.getPercentageUsed(budget);
    if (percentage >= 100) return 'exceeded';
    if (percentage >= 90) return 'warning';
    if (percentage >= 75) return 'caution';
    return 'good';
  }

  getStatusClass(budget: Budget): string {
    const percentage = this.getPercentageUsed(budget);
    if (percentage >= 100) return 'exceeded';
    if (percentage >= 90) return 'warning';
    if (percentage >= 75) return 'caution';
    return 'good';
  }

  getStatusIcon(budget: Budget): string {
    const percentage = this.getPercentageUsed(budget);
    if (percentage >= 100) return '⚠️';
    if (percentage >= 90) return '⚡';
    if (percentage >= 75) return '👀';
    return '✅';
  }

  getStatusText(budget: Budget): string {
    const percentage = this.getPercentageUsed(budget);
    if (percentage >= 100) return 'Exceeded';
    if (percentage >= 90) return 'Almost Full';
    if (percentage >= 75) return 'Getting Close';
    return 'On Track';
  }

  getBudgetInsights(budget: Budget): string | null {
    const percentage = this.getPercentageUsed(budget);
    const remaining = this.getRemainingAmount(budget);
    
    if (percentage >= 100) {
      return `You've exceeded your budget by ${this.formatCurrency(Math.abs(remaining))}`;
    }
    if (percentage >= 90) {
      return `Only ${this.formatCurrency(remaining)} left in your budget`;
    }
    if (percentage >= 75) {
      return `You've used ${percentage.toFixed(0)}% of your budget`;
    }
    return null;
  }
}
