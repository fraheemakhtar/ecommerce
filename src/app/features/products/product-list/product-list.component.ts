import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product } from '@core/models/product.model';
import { loadProducts, setFilters, clearFilters } from '../../../store/products/product.actions';
import { selectProducts, selectProductsLoading, selectCategories } from '../../../store/products/product.selectors';
import { addToCart } from '../../../store/cart/cart.actions';
import { ProductCardComponent } from '@shared/components/product-card/product-card.component';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent, LoadingSpinnerComponent],
  template: `
    <div class="container">
      <div class="products-header">
        <h1>Our Products</h1>
      </div>
      
      <div class="products-layout">
        <aside class="filters-sidebar">
          <div class="filter-section">
            <h3>Filters</h3>
            
            <div class="filter-group">
              <label>Search</label>
              <input
                type="text"
                [(ngModel)]="searchQuery"
                (ngModelChange)="onSearchChange()"
                placeholder="Search products..."
                class="filter-input"
              />
            </div>
            
            <div class="filter-group">
              <label>Category</label>
              <select [(ngModel)]="selectedCategory" (ngModelChange)="onFilterChange()" class="filter-select">
                <option value="">All Categories</option>
                @for (category of categories$ | async; track category) {
                  <option [value]="category">{{ category }}</option>
                }
              </select>
            </div>
            
            <div class="filter-group">
              <label>Price Range</label>
              <div class="price-inputs">
                <input
                  type="number"
                  [(ngModel)]="minPrice"
                  (ngModelChange)="onFilterChange()"
                  placeholder="Min"
                  class="filter-input"
                />
                <span>-</span>
                <input
                  type="number"
                  [(ngModel)]="maxPrice"
                  (ngModelChange)="onFilterChange()"
                  placeholder="Max"
                  class="filter-input"
                />
              </div>
            </div>
            
            <div class="filter-group">
              <label>Sort By</label>
              <select [(ngModel)]="sortBy" (ngModelChange)="onFilterChange()" class="filter-select">
                <option value="">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="name">Name</option>
              </select>
            </div>
            
            <button (click)="onClearFilters()" class="btn btn-secondary btn-block">
              Clear Filters
            </button>
          </div>
        </aside>
        
        <main class="products-main">
          @if (loading$ | async) {
            <app-loading-spinner message="Loading products..."></app-loading-spinner>
          } @else {
            @if ((products$ | async)?.length === 0) {
              <div class="no-products">
                <p>No products found.</p>
              </div>
            } @else {
              <div class="products-grid">
                @for (product of products$ | async; track product.id) {
                  <app-product-card
                    [product]="product"
                    (addToCart)="onAddToCart($event)"
                  ></app-product-card>
                }
              </div>
            }
          }
        </main>
      </div>
    </div>
  `,
  styles: [`
    .products-header {
      margin-bottom: 2rem;
      
      h1 {
        font-size: 2rem;
        color: #333;
      }
    }
    
    .products-layout {
      display: grid;
      grid-template-columns: 250px 1fr;
      gap: 2rem;
    }
    
    .filters-sidebar {
      position: sticky;
      top: 100px;
      height: fit-content;
    }
    
    .filter-section {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      
      h3 {
        margin-bottom: 1.5rem;
        color: #333;
      }
    }
    
    .filter-group {
      margin-bottom: 1.5rem;
      
      label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 500;
        color: #333;
      }
    }
    
    .filter-input, .filter-select {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
    }
    
    .price-inputs {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      
      input {
        flex: 1;
      }
    }
    
    .btn-block {
      width: 100%;
      margin-top: 1rem;
    }
    
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 2rem;
    }
    
    .no-products {
      text-align: center;
      padding: 4rem 2rem;
      color: #666;
      font-size: 1.2rem;
    }
    
    @media (max-width: 768px) {
      .products-layout {
        grid-template-columns: 1fr;
      }
      
      .filters-sidebar {
        position: static;
      }
    }
  `]
})
export class ProductListComponent implements OnInit {
  private store = inject(Store);
  
  products$: Observable<Product[]> = this.store.select(selectProducts);
  loading$: Observable<boolean> = this.store.select(selectProductsLoading);
  categories$: Observable<string[]> = this.store.select(selectCategories);
  
  searchQuery: string = '';
  selectedCategory: string = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;
  sortBy: string = '';
  
  ngOnInit(): void {
    this.store.dispatch(loadProducts({}));
  }
  
  onSearchChange(): void {
    // Debounce could be added here
    this.onFilterChange();
  }
  
  onFilterChange(): void {
    const filters: any = {};
    
    if (this.searchQuery) filters.search = this.searchQuery;
    if (this.selectedCategory) filters.category = this.selectedCategory;
    if (this.minPrice !== null) filters.minPrice = this.minPrice;
    if (this.maxPrice !== null) filters.maxPrice = this.maxPrice;
    
    if (this.sortBy) {
      const [field, order] = this.sortBy.split('-');
      filters.sortBy = field;
      filters.sortOrder = order || 'asc';
    }
    
    this.store.dispatch(setFilters({ filters }));
  }
  
  onClearFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = '';
    this.minPrice = null;
    this.maxPrice = null;
    this.sortBy = '';
    this.store.dispatch(clearFilters());
    this.store.dispatch(loadProducts({}));
  }
  
  onAddToCart(product: Product): void {
    this.store.dispatch(addToCart({ product, quantity: 1 }));
  }
}
