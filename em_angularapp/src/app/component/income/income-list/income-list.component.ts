import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IncomeService } from '../../../service/income.service';
import { Income } from '../../../model/income.model';

@Component({
  selector: 'app-income-list',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './income-list.component.html',
  styleUrl: './income-list.component.css'
})
export class IncomeListComponent implements OnInit {
  incomes: Income[] = [];
  isLoading = true;
  errorMessage = '';
  totalAmount = 0;

  constructor(private incomeService: IncomeService) {}

  ngOnInit() {
    this.loadIncomes();
  }

  loadIncomes() {
    this.isLoading = true;
    this.errorMessage = '';

    this.incomeService.getIncomes().subscribe({
      next: (incomes) => {
        this.incomes = incomes;
        this.totalAmount = incomes.reduce((sum, income) => sum + income.amount, 0);
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to load incomes. Please try again.';
        console.error('Error loading incomes:', error);
      }
    });
  }

  deleteIncome(id: number) {
    if (confirm('Are you sure you want to delete this income?')) {
      this.incomeService.deleteIncome(id).subscribe({
        next: () => {
          this.loadIncomes(); // Reload the list
        },
        error: (error) => {
          console.error('Error deleting income:', error);
          alert('Failed to delete income. Please try again.');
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

  // Filter and search properties
  searchTerm = '';
  selectedSource = '';
  sortBy = 'date';
  filteredIncomes: Income[] = [];


  onSearch() {
    this.applyFilters();
  }

  onFilterChange() {
    this.applyFilters();
  }

  onSortChange() {
    this.applyFilters();
  }

  applyFilters() {
    let filtered = [...this.incomes];

    // Apply search filter
    if (this.searchTerm) {
      filtered = filtered.filter(income =>
        income.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        income.source.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    // Apply source filter
    if (this.selectedSource) {
      filtered = filtered.filter(income => income.source === this.selectedSource);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (this.sortBy) {
        case 'amount':
          return b.amount - a.amount;
        case 'date':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'source':
          return a.source.localeCompare(b.source);
        default:
          return 0;
      }
    });

    this.filteredIncomes = filtered;
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedSource = '';
    this.sortBy = 'date';
    this.applyFilters();
  }

  getTotalIncome(): number {
    return this.totalAmount;
  }

  getAverageIncome(): number {
    return this.incomes.length > 0 ? this.totalAmount / this.incomes.length : 0;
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

  getFrequencyLabel(frequency: string): string {
    const labels: { [key: string]: string } = {
      'weekly': 'Weekly',
      'monthly': 'Monthly',
      'yearly': 'Yearly',
      'one-time': 'One-time'
    };
    return labels[frequency] || frequency;
  }

  getIncomeInsights(income: Income): string | null {
    const amount = income.amount;
    const avgAmount = this.getAverageIncome();
    
    if (amount > avgAmount * 1.5) {
      return 'Above average income';
    }
    if (amount < avgAmount * 0.5) {
      return 'Below average income';
    }
    return null;
  }
}
