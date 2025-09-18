import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Budget, BudgetStats } from '../model/budget.model';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class BudgetService extends BaseService {
  private endpoint = '/budgets';

  constructor(http: HttpClient) {
    super(http);
  }

  getBudgets(): Observable<Budget[]> {
    return this.http.get<Budget[]>(`${this.baseUrl}${this.endpoint}`, {
      headers: this.getAuthHeaders()
    });
  }

  getBudgetById(id: number): Observable<Budget> {
    return this.http.get<Budget>(`${this.baseUrl}${this.endpoint}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  addBudget(budget: Budget): Observable<Budget> {
    return this.http.post<Budget>(`${this.baseUrl}${this.endpoint}`, budget, {
      headers: this.getAuthHeaders()
    });
  }

  updateBudget(id: number, budget: Budget): Observable<Budget> {
    return this.http.put<Budget>(`${this.baseUrl}${this.endpoint}/${id}`, budget, {
      headers: this.getAuthHeaders()
    });
  }

  deleteBudget(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${this.endpoint}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  getBudgetStats(): Observable<BudgetStats> {
    return this.http.get<BudgetStats>(`${this.baseUrl}${this.endpoint}/stats`, {
      headers: this.getAuthHeaders()
    });
  }
}


