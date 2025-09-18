export interface Income {
  id?: number;
  amount: number;
  description: string;
  date: string;
  source: string;
  frequency?: string;
  taxable?: boolean;
  notes?: string;
  user?: User;
  createdAt?: string;
  updatedAt?: string;
}

export interface IncomeStats {
  totalAmount: number;
  incomeCount: number;
  averageAmount: number;
  trend?: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

