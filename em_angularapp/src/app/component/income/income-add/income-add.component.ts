import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IncomeService } from '../../../service/income.service';
import { Income } from '../../../model/income.model';

@Component({
  selector: 'app-income-add',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './income-add.component.html',
  styleUrl: './income-add.component.css'
})
export class IncomeAddComponent implements OnInit {
  incomeForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private incomeService: IncomeService,
    private router: Router
  ) {
    this.incomeForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(0.01)]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      date: ['', [Validators.required]],
      source: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  ngOnInit() {
    // Set default date to today
    this.incomeForm.patchValue({
      date: new Date().toISOString().split('T')[0]
    });
  }

  onSubmit() {
    if (this.incomeForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const incomeData: Income = this.incomeForm.value;

      this.incomeService.addIncome(incomeData).subscribe({
        next: (income) => {
          this.isLoading = false;
          this.router.navigate(['/incomes']);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error || 'Failed to add income. Please try again.';
        }
      });
    }
  }

  onCancel() {
    this.router.navigate(['/dashboard']);
  }

  getFieldError(fieldName: string): string {
    const field = this.incomeForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      }
      if (field.errors['minlength']) {
        if (fieldName === 'description') {
          return 'Description must be at least 3 characters long';
        }
        return 'Source must be at least 2 characters long';
      }
      if (field.errors['min']) {
        return 'Amount must be greater than 0';
      }
    }
    return '';
  }

  // Mock data for suggestions
  amountSuggestions = [100, 250, 500, 1000, 2000, 5000];
  descriptionSuggestions = ['Salary', 'Freelance', 'Bonus', 'Investment', 'Side Hustle', 'Gift'];
  quickAmounts = [100, 500, 1000, 2000, 5000, 10000];
  recentIncomes = [
    { id: 1, amount: 3000, description: 'Monthly Salary', source: 'Salary', date: new Date() },
    { id: 2, amount: 500, description: 'Freelance Work', source: 'Freelance', date: new Date() },
    { id: 3, amount: 200, description: 'Investment Return', source: 'Investment', date: new Date() }
  ];

  selectedSource: string | null = null;

  onAmountChange(event: any) {
    const amount = parseFloat(event.target.value);
    if (amount > 0) {
      this.updateAmountSuggestions(amount);
    }
  }

  updateAmountSuggestions(amount: number) {
    const baseAmount = Math.round(amount / 100) * 100;
    this.amountSuggestions = [
      baseAmount - 200,
      baseAmount - 100,
      baseAmount,
      baseAmount + 100,
      baseAmount + 200,
      baseAmount + 500
    ].filter(a => a > 0);
  }

  selectAmount(amount: number) {
    this.incomeForm.patchValue({ amount: amount });
  }

  setToday() {
    this.incomeForm.patchValue({
      date: new Date().toISOString().split('T')[0]
    });
  }

  setYesterday() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    this.incomeForm.patchValue({
      date: yesterday.toISOString().split('T')[0]
    });
  }

  onDescriptionChange(event: any) {
    const description = event.target.value;
    if (description.length > 2) {
      this.descriptionSuggestions = this.descriptionSuggestions.filter(d => 
        d.toLowerCase().includes(description.toLowerCase())
      );
    }
  }

  selectDescription(description: string) {
    this.incomeForm.patchValue({ description: description });
  }

  onSourceChange(event: any) {
    this.selectedSource = event.target.value;
  }

  getSourceIcon(source: string): string {
    const icons: { [key: string]: string } = {
      'Salary': '💼',
      'Freelance': '💻',
      'Investment': '📈',
      'Business': '🏢',
      'Bonus': '🎁',
      'Other': '💰'
    };
    return icons[source] || '💰';
  }

  getSourceLabel(source: string): string {
    return source;
  }

  setQuickAmount(amount: number) {
    this.incomeForm.patchValue({ amount: amount });
  }

  duplicateIncome(income: any) {
    this.incomeForm.patchValue({
      amount: income.amount,
      description: income.description,
      source: income.source
    });
  }
}
