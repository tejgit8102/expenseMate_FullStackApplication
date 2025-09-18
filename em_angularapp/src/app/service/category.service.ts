import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../model/expense.model';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class CategoryService extends BaseService {
  private endpoint = '/categories';

  constructor(http: HttpClient) {
    super(http);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.baseUrl}${this.endpoint}`, {
      headers: this.getAuthHeaders()
    });
  }

  getCategoryById(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.baseUrl}${this.endpoint}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  addCategory(category: Category): Observable<Category> {
    return this.http.post<Category>(`${this.baseUrl}${this.endpoint}`, category, {
      headers: this.getAuthHeaders()
    });
  }

  updateCategory(id: number, category: Category): Observable<Category> {
    return this.http.put<Category>(`${this.baseUrl}${this.endpoint}/${id}`, category, {
      headers: this.getAuthHeaders()
    });
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${this.endpoint}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }
}


