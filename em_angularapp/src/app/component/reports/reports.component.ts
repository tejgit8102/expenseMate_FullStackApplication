import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../../service/expense.service';
import { IncomeService } from '../../service/income.service';
import { BudgetService } from '../../service/budget.service';
import { Expense } from '../../model/expense.model';
import { Income } from '../../model/income.model';
import { Budget } from '../../model/budget.model';

@Component({
  selector: 'app-reports',
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent implements OnInit {
  expenses: Expense[] = [];
  incomes: Income[] = [];
  budgets: Budget[] = [];
  isLoading = true;
  errorMessage = '';
  
  // Date filters
  startDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0];
  endDate = new Date().toISOString().split('T')[0];
  
  // Report data
  totalExpenses = 0;
  totalIncomes = 0;
  netIncome = 0;
  expenseByCategory: any[] = [];
  incomeBySource: any[] = [];
  monthlyTrends: any[] = [];
  
  // Chart data
  chartData: any = {};
  chartOptions: any = {};

  constructor(
    private expenseService: ExpenseService,
    private incomeService: IncomeService,
    private budgetService: BudgetService
  ) {}

  ngOnInit() {
    this.loadReportData();
  }

  loadReportData() {
    this.isLoading = true;
    this.errorMessage = '';

    // Load expenses and incomes in parallel
    Promise.all([
      this.expenseService.getExpenses().toPromise(),
      this.incomeService.getIncomes().toPromise(),
      this.budgetService.getBudgets().toPromise()
    ]).then(([expenses, incomes, budgets]) => {
      this.expenses = expenses || [];
      this.incomes = incomes || [];
      this.budgets = budgets || [];
      
      this.calculateReportData();
      this.generateCharts();
      this.isLoading = false;
    }).catch(error => {
      this.isLoading = false;
      this.errorMessage = 'Failed to load report data. Please try again.';
      console.error('Error loading report data:', error);
    });
  }

  calculateReportData() {
    // Filter data by date range
    const filteredExpenses = this.expenses.filter(expense => 
      new Date(expense.date) >= new Date(this.startDate) && 
      new Date(expense.date) <= new Date(this.endDate)
    );
    
    const filteredIncomes = this.incomes.filter(income => 
      new Date(income.date) >= new Date(this.startDate) && 
      new Date(income.date) <= new Date(this.endDate)
    );

    // Calculate totals
    this.totalExpenses = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    this.totalIncomes = filteredIncomes.reduce((sum, income) => sum + income.amount, 0);
    this.netIncome = this.totalIncomes - this.totalExpenses;

    // Calculate expense by category
    this.expenseByCategory = this.calculateCategoryBreakdown(filteredExpenses, 'category');
    
    // Calculate income by source
    this.incomeBySource = this.calculateSourceBreakdown(filteredIncomes);
    
    // Calculate monthly trends
    this.monthlyTrends = this.calculateMonthlyTrends(filteredExpenses, filteredIncomes);
  }

  calculateCategoryBreakdown(expenses: Expense[], groupBy: string): any[] {
    const breakdown: { [key: string]: number } = {};
    
    expenses.forEach(expense => {
      const key = expense.category?.name || 'Uncategorized';
      breakdown[key] = (breakdown[key] || 0) + expense.amount;
    });

    return Object.entries(breakdown).map(([name, amount]) => ({
      name,
      amount,
      percentage: (amount / this.totalExpenses) * 100
    })).sort((a, b) => b.amount - a.amount);
  }

  calculateSourceBreakdown(incomes: Income[]): any[] {
    const breakdown: { [key: string]: number } = {};
    
    incomes.forEach(income => {
      const key = income.source || 'Unknown';
      breakdown[key] = (breakdown[key] || 0) + income.amount;
    });

    return Object.entries(breakdown).map(([name, amount]) => ({
      name,
      amount,
      percentage: (amount / this.totalIncomes) * 100
    })).sort((a, b) => b.amount - a.amount);
  }

  calculateMonthlyTrends(expenses: Expense[], incomes: Income[]): any[] {
    const trends: { [key: string]: { expenses: number, incomes: number } } = {};
    
    // Group by month
    [...expenses, ...incomes].forEach(item => {
      const month = new Date(item.date).toISOString().substring(0, 7); // YYYY-MM
      if (!trends[month]) {
        trends[month] = { expenses: 0, incomes: 0 };
      }
      
      if ('amount' in item) {
        if ('category' in item) {
          trends[month].expenses += item.amount;
        } else {
          trends[month].incomes += item.amount;
        }
      }
    });

    return Object.entries(trends).map(([month, data]) => ({
      month,
      expenses: data.expenses,
      incomes: data.incomes,
      net: data.incomes - data.expenses
    })).sort((a, b) => a.month.localeCompare(b.month));
  }

  generateCharts() {
    // Expense by category pie chart
    this.chartData.expenseByCategory = {
      labels: this.expenseByCategory.map(item => item.name),
      datasets: [{
        data: this.expenseByCategory.map(item => item.amount),
        backgroundColor: [
          '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
          '#DDA0DD', '#98D8C8', '#F7DC6F', '#FFB347', '#87CEEB'
        ]
      }]
    };

    // Income vs Expense bar chart
    this.chartData.incomeVsExpense = {
      labels: this.monthlyTrends.map(item => item.month),
      datasets: [
        {
          label: 'Income',
          data: this.monthlyTrends.map(item => item.incomes),
          backgroundColor: '#48bb78'
        },
        {
          label: 'Expenses',
          data: this.monthlyTrends.map(item => item.expenses),
          backgroundColor: '#e53e3e'
        }
      ]
    };

    // Monthly trends line chart
    this.chartData.monthlyTrends = {
      labels: this.monthlyTrends.map(item => item.month),
      datasets: [
        {
          label: 'Net Income',
          data: this.monthlyTrends.map(item => item.net),
          borderColor: '#667eea',
          backgroundColor: 'rgba(102, 126, 234, 0.1)',
          fill: true
        }
      ]
    };

    // Chart options
    this.chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    };
  }

  onDateRangeChange() {
    this.loadReportData();
  }

  exportToCSV() {
    const csvData = this.generateCSVData();
    this.downloadCSV(csvData, `expense-report-${this.startDate}-to-${this.endDate}.csv`);
  }

  generateCSVData(): string {
    let csv = 'Date,Type,Category/Source,Description,Amount\n';
    
    // Add expenses
    this.expenses.forEach(expense => {
      csv += `${expense.date},Expense,${expense.category?.name || 'Uncategorized'},${expense.description},${expense.amount}\n`;
    });
    
    // Add incomes
    this.incomes.forEach(income => {
      csv += `${income.date},Income,${income.source},${income.description},${income.amount}\n`;
    });
    
    return csv;
  }

  downloadCSV(csvData: string, filename: string) {
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  formatPercentage(value: number): string {
    return value.toFixed(1) + '%';
  }

  getCategoryColor(categoryName: string): string {
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
      '#DDA0DD', '#98D8C8', '#F7DC6F', '#FFB347', '#87CEEB'
    ];
    const index = categoryName.length % colors.length;
    return colors[index];
  }
}
