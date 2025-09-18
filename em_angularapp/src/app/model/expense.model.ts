export interface Expense {
  id?: number;
  amount: number;
  description: string;
  date: string;
  category?: Category;
  categoryName?: string;
  receiptUrl?: string;
  status?: string;
  user?: User;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: number;
  name: string;
  type: string;  
  description?: string;
  icon?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ExpenseStats {
  totalAmount: number;
  expenseCount: number;
  averageAmount: number;
  trend?: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}
