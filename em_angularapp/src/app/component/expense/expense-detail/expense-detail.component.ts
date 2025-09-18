import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ExpenseService } from '../../../service/expense.service';
import { Expense } from '../../../model/expense.model';

@Component({
  selector: 'app-expense-detail',
  imports: [CommonModule, RouterModule],
  templateUrl: './expense-detail.component.html',
  styleUrl: './expense-detail.component.css'
})
export class ExpenseDetailComponent implements OnInit {
  expense: Expense | null = null;
  isLoading = true;
  errorMessage = '';

  constructor(
    private expenseService: ExpenseService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadExpense(+id);
    }
  }

  loadExpense(id: number) {
    this.isLoading = true;
    this.errorMessage = '';

    this.expenseService.getExpenseById(id).subscribe({
      next: (expense) => {
        this.expense = expense;
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to load expense details.';
        console.error('Error loading expense:', error);
      }
    });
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
}
