import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Income, IncomeStats } from '../model/income.model';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class IncomeService extends BaseService {
  private endpoint = '/incomes';

  constructor(http: HttpClient) {
    super(http);
  }

  getIncomes(): Observable<Income[]> {
    return this.http.get<Income[]>(`${this.baseUrl}${this.endpoint}`, {
      headers: this.getAuthHeaders()
    });
  }

  getIncomeById(id: number): Observable<Income> {
    return this.http.get<Income>(`${this.baseUrl}${this.endpoint}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  addIncome(income: Income): Observable<Income> {
    return this.http.post<Income>(`${this.baseUrl}${this.endpoint}`, income, {
      headers: this.getAuthHeaders()
    });
  }

  updateIncome(id: number, income: Income): Observable<Income> {
    return this.http.put<Income>(`${this.baseUrl}${this.endpoint}/${id}`, income, {
      headers: this.getAuthHeaders()
    });
  }

  deleteIncome(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${this.endpoint}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  getIncomesBetween(startDate: string, endDate: string): Observable<Income[]> {
    return this.http.get<Income[]>(`${this.baseUrl}${this.endpoint}/between`, {
      headers: this.getAuthHeaders(),
      params: {
        start: startDate,
        end: endDate
      }
    });
  }

  getMonthlyStats(): Observable<IncomeStats> {
    return this.http.get<IncomeStats>(`${this.baseUrl}${this.endpoint}/stats/monthly`, {
      headers: this.getAuthHeaders()
    });
  }
}


