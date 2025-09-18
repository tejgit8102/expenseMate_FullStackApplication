import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Expense, ExpenseStats } from '../model/expense.model';
import { PaginationResponse, PaginationParams } from '../model/pagination.model';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService extends BaseService {
  private endpoint = '/expenses';

  constructor(http: HttpClient) {
    super(http);
  }

  getExpenses(): Observable<Expense[]> {
    return this.http.get<Expense[]>(`${this.baseUrl}${this.endpoint}`, {
      headers: this.getAuthHeaders()
    });
  }

  getExpenseById(id: number): Observable<Expense> {
    return this.http.get<Expense>(`${this.baseUrl}${this.endpoint}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  addExpense(expense: Expense): Observable<Expense> {
    return this.http.post<Expense>(`${this.baseUrl}${this.endpoint}`, expense, {
      headers: this.getAuthHeaders()
    });
  }

  updateExpense(id: number, expense: Expense): Observable<Expense> {
    return this.http.put<Expense>(`${this.baseUrl}${this.endpoint}/${id}`, expense, {
      headers: this.getAuthHeaders()
    });
  }

  deleteExpense(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${this.endpoint}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  getExpensesBetween(startDate: string, endDate: string): Observable<Expense[]> {
    return this.http.get<Expense[]>(`${this.baseUrl}${this.endpoint}/between`, {
      headers: this.getAuthHeaders(),
      params: {
        start: startDate,
        end: endDate
      }
    });
  }

  getExpensesByCategory(categoryId: number): Observable<Expense[]> {
    return this.http.get<Expense[]>(`${this.baseUrl}${this.endpoint}/category/${categoryId}`, {
      headers: this.getAuthHeaders()
    });
  }

  getMonthlyStats(): Observable<ExpenseStats> {
    return this.http.get<ExpenseStats>(`${this.baseUrl}${this.endpoint}/stats/monthly`, {
      headers: this.getAuthHeaders()
    });
  }

  // Paginated methods
  getExpensesPaginated(params: PaginationParams): Observable<PaginationResponse<Expense>> {
    return this.http.get<PaginationResponse<Expense>>(`${this.baseUrl}${this.endpoint}/paginated`, {
      headers: this.getAuthHeaders(),
      params: {
        page: params.page.toString(),
        size: params.size.toString(),
        sortBy: params.sortBy,
        sortDir: params.sortDir
      }
    });
  }

  getExpensesBetweenPaginated(startDate: string, endDate: string, params: PaginationParams): Observable<PaginationResponse<Expense>> {
    return this.http.get<PaginationResponse<Expense>>(`${this.baseUrl}${this.endpoint}/between/paginated`, {
      headers: this.getAuthHeaders(),
      params: {
        start: startDate,
        end: endDate,
        page: params.page.toString(),
        size: params.size.toString(),
        sortBy: params.sortBy,
        sortDir: params.sortDir
      }
    });
  }

  getExpensesByCategoryPaginated(categoryId: number, params: PaginationParams): Observable<PaginationResponse<Expense>> {
    return this.http.get<PaginationResponse<Expense>>(`${this.baseUrl}${this.endpoint}/category/${categoryId}/paginated`, {
      headers: this.getAuthHeaders(),
      params: {
        page: params.page.toString(),
        size: params.size.toString(),
        sortBy: params.sortBy,
        sortDir: params.sortDir
      }
    });
  }

  getExpensesByDateRangePaginated(startDate: string, endDate: string, params: PaginationParams): Observable<PaginationResponse<Expense>> {
    return this.http.get<PaginationResponse<Expense>>(`${this.baseUrl}${this.endpoint}/date-range/paginated`, {
      headers: this.getAuthHeaders(),
      params: {
        startDate: startDate,
        endDate: endDate,
        page: params.page.toString(),
        size: params.size.toString(),
        sortBy: params.sortBy,
        sortDir: params.sortDir
      }
    });
  }
}

