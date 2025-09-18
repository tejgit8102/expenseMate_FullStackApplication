import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../../../service/expense.service';
import { Expense } from '../../../model/expense.model';
import { PaginationResponse, PaginationParams } from '../../../model/pagination.model';
import { PaginationComponent } from '../../shared/pagination/pagination.component';

@Component({
  selector: 'app-expense-list',
  imports: [CommonModule, RouterModule, FormsModule, PaginationComponent],
  templateUrl: './expense-list.component.html',
  styleUrl: './expense-list.component.css'
})
export class ExpenseListComponent implements OnInit {
  expenses: Expense[] = [];
  isLoading = true;
  errorMessage = '';
  totalAmount = 0;
  
  // Pagination properties
  paginationData: PaginationResponse<Expense> | null = null;
  currentPage = 0;
  pageSize = 10;
  sortBy = 'date';
  sortDir: 'asc' | 'desc' = 'desc';
  
  // Filter properties
  startDate = '';
  endDate = '';
  categoryId: number | null = null;
  useDateFilter = false;
  useCategoryFilter = false;

  constructor(private expenseService: ExpenseService) {}

  ngOnInit() {
    this.loadExpenses();
  }

  loadExpenses() {
    this.isLoading = true;
    this.errorMessage = '';

    const params: PaginationParams = {
      page: this.currentPage,
      size: this.pageSize,
      sortBy: this.sortBy,
      sortDir: this.sortDir
    };

    let request$;
    
    if (this.useDateFilter && this.startDate && this.endDate) {
      request$ = this.expenseService.getExpensesBetweenPaginated(this.startDate, this.endDate, params);
    } else if (this.useCategoryFilter && this.categoryId) {
      request$ = this.expenseService.getExpensesByCategoryPaginated(this.categoryId, params);
    } else {
      request$ = this.expenseService.getExpensesPaginated(params);
    }

    request$.subscribe({
      next: (response) => {
        this.paginationData = response;
        this.expenses = response.content;
        this.totalAmount = this.expenses.reduce((sum, expense) => sum + expense.amount, 0);
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to load expenses. Please try again.';
        console.error('Error loading expenses:', error);
      }
    });
  }

  deleteExpense(id: number) {
    if (confirm('Are you sure you want to delete this expense?')) {
      this.expenseService.deleteExpense(id).subscribe({
        next: () => {
          this.loadExpenses(); // Reload the list
        },
        error: (error) => {
          console.error('Error deleting expense:', error);
          alert('Failed to delete expense. Please try again.');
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

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }

  // Pagination methods
  onPageChange(page: number) {
    this.currentPage = page;
    this.loadExpenses();
  }

  onPageSizeChange(size: number) {
    this.pageSize = size;
    this.currentPage = 0; // Reset to first page
    this.loadExpenses();
  }

  onSortChange(sortBy: string) {
    if (this.sortBy === sortBy) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = sortBy;
      this.sortDir = 'asc';
    }
    this.currentPage = 0; // Reset to first page
    this.loadExpenses();
  }

  // Filter methods
  applyDateFilter() {
    this.useDateFilter = true;
    this.useCategoryFilter = false;
    this.currentPage = 0;
    this.loadExpenses();
  }

  applyCategoryFilter() {
    this.useCategoryFilter = true;
    this.useDateFilter = false;
    this.currentPage = 0;
    this.loadExpenses();
  }

  clearFilters() {
    this.useDateFilter = false;
    this.useCategoryFilter = false;
    this.startDate = '';
    this.endDate = '';
    this.categoryId = null;
    this.currentPage = 0;
    this.loadExpenses();
  }

  // Getters for pagination component
  get totalPages(): number {
    return this.paginationData?.totalPages || 0;
  }

  get totalElements(): number {
    return this.paginationData?.totalElements || 0;
  }

  get hasNext(): boolean {
    return this.paginationData?.hasNext || false;
  }

  get hasPrevious(): boolean {
    return this.paginationData?.hasPrevious || false;
  }
}
