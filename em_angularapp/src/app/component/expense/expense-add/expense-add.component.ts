import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ExpenseService } from '../../../service/expense.service';
import { CategoryService } from '../../../service/category.service';
import { Expense, Category } from '../../../model/expense.model';

@Component({
  selector: 'app-expense-add',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './expense-add.component.html',
  styleUrl: './expense-add.component.css'
})
export class ExpenseAddComponent implements OnInit {
  expenseForm: FormGroup;
  categories: Category[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private expenseService: ExpenseService,
    private categoryService: CategoryService,
    private router: Router
  ) {
    this.expenseForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(0.01)]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      date: ['', [Validators.required]],
      categoryId: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.loadCategories();
    // Set default date to today
    this.expenseForm.patchValue({
      date: new Date().toISOString().split('T')[0]
    });
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
        this.errorMessage = 'Failed to load categories';
      }
    });
  }

  onSubmit() {
    if (this.expenseForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const expenseData: Expense = {
        ...this.expenseForm.value,
        category: this.categories.find(c => c.id === this.expenseForm.value.categoryId)
      };

      this.expenseService.addExpense(expenseData).subscribe({
        next: (expense) => {
          this.isLoading = false;
          this.router.navigate(['/expenses']);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error || 'Failed to add expense. Please try again.';
        }
      });
    }
  }

  onCancel() {
    this.router.navigate(['/dashboard']);
  }

  getFieldError(fieldName: string): string {
    const field = this.expenseForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      }
      if (field.errors['minlength']) {
        return 'Description must be at least 3 characters long';
      }
      if (field.errors['min']) {
        return 'Amount must be greater than 0';
      }
    }
    return '';
  }

  // Mock data for suggestions
  amountSuggestions = [10, 25, 50, 100, 200, 500];
  descriptionSuggestions = ['Coffee', 'Lunch', 'Gas', 'Groceries', 'Movie', 'Dinner'];
  quickAmounts = [5, 10, 20, 50, 100, 200];
  recentExpenses = [
    { id: 1, amount: 15.50, description: 'Coffee', category: 'Food', date: new Date() },
    { id: 2, amount: 45.00, description: 'Lunch', category: 'Food', date: new Date() },
    { id: 3, amount: 30.00, description: 'Gas', category: 'Transportation', date: new Date() }
  ];

  selectedCategory: Category | null = null;

  onAmountChange(event: any) {
    const amount = parseFloat(event.target.value);
    if (amount > 0) {
      // Update suggestions based on amount
      this.updateAmountSuggestions(amount);
    }
  }

  updateAmountSuggestions(amount: number) {
    // Generate suggestions around the entered amount
    const baseAmount = Math.round(amount / 10) * 10;
    this.amountSuggestions = [
      baseAmount - 20,
      baseAmount - 10,
      baseAmount,
      baseAmount + 10,
      baseAmount + 20,
      baseAmount + 50
    ].filter(a => a > 0);
  }

  selectAmount(amount: number) {
    this.expenseForm.patchValue({ amount: amount });
  }

  setToday() {
    this.expenseForm.patchValue({
      date: new Date().toISOString().split('T')[0]
    });
  }

  setYesterday() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    this.expenseForm.patchValue({
      date: yesterday.toISOString().split('T')[0]
    });
  }

  onDescriptionChange(event: any) {
    const description = event.target.value;
    if (description.length > 2) {
      // Filter suggestions based on input
      this.descriptionSuggestions = this.descriptionSuggestions.filter(d => 
        d.toLowerCase().includes(description.toLowerCase())
      );
    }
  }

  selectDescription(description: string) {
    this.expenseForm.patchValue({ description: description });
  }

  onCategoryChange(event: any) {
    const categoryId = event.target.value;
    this.selectedCategory = this.categories.find(c => c.id === categoryId) || null;
  }

  setQuickAmount(amount: number) {
    this.expenseForm.patchValue({ amount: amount });
  }

  duplicateExpense(expense: any) {
    this.expenseForm.patchValue({
      amount: expense.amount,
      description: expense.description,
      categoryId: this.categories.find(c => c.name === expense.category)?.id || ''
    });
  }
}
