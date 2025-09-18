export interface Budget {
  id?: number;
  category?: Category;
  categoryName?: string;
  monthlyLimit: number;
  month: number;
  year: number;
  spentAmount: number;
  notes?: string;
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
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface BudgetStats {
  totalBudget: number;
  totalSpent: number;
  remaining: number;
  percentageUsed: number;
}
