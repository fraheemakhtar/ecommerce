import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product } from '@core/models/product.model';
import { loadProduct } from '../../../store/products/product.actions';
import { selectSelectedProduct, selectProductsLoading } from '../../../store/products/product.selectors';
import { addToCart } from '../../../store/cart/cart.actions';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, LoadingSpinnerComponent],
  template: `
    <div class="container">
      @if (loading$ | async) {
        <app-loading-spinner message="Loading product details..."></app-loading-spinner>
      } @else {
        @if (product$ | async; as product) {
          <div class="product-detail">
          <div class="breadcrumb">
            <a routerLink="/products">Products</a> / {{ product.name }}
          </div>
          
          <div class="product-content">
            <div class="product-image-section">
              <img [src]="product.image" [alt]="product.name" class="product-image" />
            </div>
            
            <div class="product-info">
              <h1>{{ product.name }}</h1>
              
              <div class="product-rating">
                <span class="rating">⭐ {{ product.rating }}</span>
                <span class="reviews">({{ product.reviews }} reviews)</span>
              </div>
              
              <div class="product-price">
                <span class="price">\${{ product.price.toFixed(2) }}</span>
              </div>
              
              <div class="product-description">
                <h3>Description</h3>
                <p>{{ product.description }}</p>
              </div>
              
              <div class="product-meta">
                <div class="meta-item">
                  <strong>Category:</strong> {{ product.category }}
                </div>
                <div class="meta-item">
                  <strong>Stock:</strong> 
                  @if (product.stock > 0) {
                    <span class="in-stock">{{ product.stock }} available</span>
                  } @else {
                    <span class="out-of-stock">Out of stock</span>
                  }
                </div>
              </div>
              
              <div class="product-actions">
                <div class="quantity-selector">
                  <label>Quantity:</label>
                  <div class="quantity-input">
                    <button (click)="decrementQuantity()" [disabled]="quantity <= 1">-</button>
                    <input type="number" [(ngModel)]="quantity" min="1" [max]="product.stock" readonly />
                    <button (click)="incrementQuantity()" [disabled]="quantity >= product.stock">+</button>
                  </div>
                </div>
                
                @if (product.stock > 0) {
                  <button (click)="onAddToCart(product)" class="btn btn-primary btn-large">
                    Add to Cart
                  </button>
                } @else {
                  <button class="btn btn-secondary btn-large" disabled>
                    Out of Stock
                  </button>
                }
              </div>
            </div>
          </div>
        </div>
        } @else {
          <div class="not-found">
            <h2>Product not found</h2>
            <a routerLink="/products" class="btn btn-primary">Back to Products</a>
          </div>
        }
      }
    </div>
  `,
  styles: [`
    .breadcrumb {
      margin-bottom: 2rem;
      color: #666;
      
      a {
        color: #007bff;
        text-decoration: none;
        
        &:hover {
          text-decoration: underline;
        }
      }
    }
    
    .product-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .product-image-section {
      .product-image {
        width: 100%;
        border-radius: 8px;
      }
    }
    
    .product-info {
      h1 {
        font-size: 2rem;
        margin-bottom: 1rem;
        color: #333;
      }
    }
    
    .product-rating {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.5rem;
      
      .rating {
        font-size: 1.2rem;
        color: #f59e0b;
        font-weight: bold;
      }
      
      .reviews {
        color: #666;
      }
    }
    
    .product-price {
      margin-bottom: 2rem;
      
      .price {
        font-size: 2.5rem;
        font-weight: bold;
        color: #007bff;
      }
    }
    
    .product-description {
      margin-bottom: 2rem;
      
      h3 {
        margin-bottom: 1rem;
        color: #333;
      }
      
      p {
        line-height: 1.6;
        color: #666;
      }
    }
    
    .product-meta {
      margin-bottom: 2rem;
      
      .meta-item {
        margin-bottom: 0.5rem;
        
        strong {
          margin-right: 0.5rem;
        }
      }
      
      .in-stock {
        color: #28a745;
        font-weight: 500;
      }
      
      .out-of-stock {
        color: #dc3545;
        font-weight: 500;
      }
    }
    
    .product-actions {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .quantity-selector {
      label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 500;
      }
    }
    
    .quantity-input {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      width: fit-content;
      
      button {
        width: 40px;
        height: 40px;
        border: 1px solid #ddd;
        background: white;
        border-radius: 4px;
        cursor: pointer;
        font-size: 1.2rem;
        
        &:hover:not(:disabled) {
          background: #f5f5f5;
        }
        
        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }
      
      input {
        width: 60px;
        height: 40px;
        text-align: center;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 1rem;
      }
    }
    
    .btn-large {
      padding: 1rem 2rem;
      font-size: 1.1rem;
    }
    
    .not-found {
      text-align: center;
      padding: 4rem 2rem;
      
      h2 {
        margin-bottom: 2rem;
        color: #666;
      }
    }
    
    @media (max-width: 768px) {
      .product-content {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private store = inject(Store);
  
  product$: Observable<Product | null> = this.store.select(selectSelectedProduct);
  loading$: Observable<boolean> = this.store.select(selectProductsLoading);
  
  quantity: number = 1;
  
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.store.dispatch(loadProduct({ id }));
    }
  }
  
  incrementQuantity(): void {
    this.quantity++;
  }
  
  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
  
  onAddToCart(product: Product): void {
    this.store.dispatch(addToCart({ product, quantity: this.quantity }));
  }
}
