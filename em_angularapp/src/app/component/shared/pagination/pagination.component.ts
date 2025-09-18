import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="pagination-container" *ngIf="totalPages > 1">
      <div class="pagination-info">
        Showing {{ (currentPage * pageSize) + 1 }} to {{ Math.min((currentPage + 1) * pageSize, totalElements) }} 
        of {{ totalElements }} entries
      </div>
      
      <div class="pagination-controls">
        <button 
          class="pagination-btn" 
          [disabled]="currentPage === 0"
          (click)="goToPage(0)"
          title="First Page">
          ««
        </button>
        
        <button 
          class="pagination-btn" 
          [disabled]="!hasPrevious"
          (click)="goToPage(currentPage - 1)"
          title="Previous Page">
          ‹
        </button>
        
        <div class="page-numbers">
          <button 
            *ngFor="let page of getVisiblePages()" 
            class="pagination-btn page-number"
            [class.active]="page === currentPage"
            [class.disabled]="page === '...'"
            (click)="onPageClick(page)"
            [disabled]="page === '...'">
            {{ page }}
          </button>
        </div>
        
        <button 
          class="pagination-btn" 
          [disabled]="!hasNext"
          (click)="goToPage(currentPage + 1)"
          title="Next Page">
          ›
        </button>
        
        <button 
          class="pagination-btn" 
          [disabled]="currentPage === totalPages - 1"
          (click)="goToPage(totalPages - 1)"
          title="Last Page">
          »»
        </button>
      </div>
      
      <div class="pagination-size">
        <label for="pageSize">Items per page:</label>
        <select 
          id="pageSize" 
          [(ngModel)]="pageSize" 
          (change)="onPageSizeChange()"
          class="page-size-select">
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="50">50</option>
        </select>
      </div>
    </div>
  `,
  styles: [`
    .pagination-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 20px 0;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 8px;
      flex-wrap: wrap;
      gap: 15px;
    }

    .pagination-info {
      color: #6c757d;
      font-size: 14px;
    }

    .pagination-controls {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .pagination-btn {
      padding: 8px 12px;
      border: 1px solid #dee2e6;
      background: white;
      color: #495057;
      cursor: pointer;
      border-radius: 4px;
      transition: all 0.2s;
      font-size: 14px;
      min-width: 40px;
    }

    .pagination-btn:hover:not(:disabled) {
      background: #e9ecef;
      border-color: #adb5bd;
    }

    .pagination-btn:disabled {
      background: #f8f9fa;
      color: #6c757d;
      cursor: not-allowed;
      border-color: #dee2e6;
    }

    .pagination-btn.active {
      background: #007bff;
      color: white;
      border-color: #007bff;
    }

    .page-numbers {
      display: flex;
      gap: 2px;
    }

    .page-number {
      min-width: 35px;
    }

    .pagination-size {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .pagination-size label {
      font-size: 14px;
      color: #495057;
    }

    .page-size-select {
      padding: 6px 10px;
      border: 1px solid #ced4da;
      border-radius: 4px;
      background: white;
      font-size: 14px;
    }

    @media (max-width: 768px) {
      .pagination-container {
        flex-direction: column;
        text-align: center;
      }
      
      .pagination-controls {
        justify-content: center;
      }
    }
  `]
})
export class PaginationComponent implements OnInit {
  @Input() currentPage: number = 0;
  @Input() totalPages: number = 0;
  @Input() totalElements: number = 0;
  @Input() pageSize: number = 10;
  @Input() hasNext: boolean = false;
  @Input() hasPrevious: boolean = false;
  
  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();

  Math = Math;

  ngOnInit() {
    // Initialize page size if not set
    if (!this.pageSize) {
      this.pageSize = 10;
    }
  }

  goToPage(page: number) {
    if (page >= 0 && page < this.totalPages && page !== this.currentPage) {
      this.pageChange.emit(page);
    }
  }

  onPageSizeChange() {
    this.pageSizeChange.emit(this.pageSize);
  }

  onPageClick(page: number | string) {
    if (page !== '...' && typeof page === 'number') {
      this.goToPage(page);
    }
  }

  getVisiblePages(): (number | string)[] {
    const pages: (number | string)[] = [];
    const maxVisible = 5;
    
    if (this.totalPages <= maxVisible) {
      // Show all pages if total is less than max visible
      for (let i = 0; i < this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show first page
      pages.push(0);
      
      if (this.currentPage > 2) {
        pages.push('...');
      }
      
      // Show pages around current page
      const start = Math.max(1, this.currentPage - 1);
      const end = Math.min(this.totalPages - 1, this.currentPage + 1);
      
      for (let i = start; i <= end; i++) {
        if (i !== 0 && i !== this.totalPages - 1) {
          pages.push(i);
        }
      }
      
      if (this.currentPage < this.totalPages - 3) {
        pages.push('...');
      }
      
      // Show last page
      if (this.totalPages > 1) {
        pages.push(this.totalPages - 1);
      }
    }
    
    return pages;
  }
}

