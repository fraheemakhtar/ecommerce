import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '@core/models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="product-card">
      <a [routerLink]="['/products', product.id]" class="product-image">
        <img [src]="product.image" [alt]="product.name" />
      </a>
      
      <div class="product-details">
        <h3 class="product-name">
          <a [routerLink]="['/products', product.id]">{{ product.name }}</a>
        </h3>
        
        <p class="product-description">{{ product.description | slice:0:100 }}...</p>
        
        <div class="product-rating">
          <span class="rating">⭐ {{ product.rating }}</span>
          <span class="reviews">({{ product.reviews }} reviews)</span>
        </div>
        
        <div class="product-footer">
          <span class="product-price">\${{ product.price.toFixed(2) }}</span>
          
          @if (product.stock > 0) {
            <button (click)="onAddToCart()" class="btn btn-primary">
              Add to Cart
            </button>
          } @else {
            <button class="btn btn-secondary" disabled>Out of Stock</button>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
      
      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 4px 16px rgba(0,0,0,0.15);
      }
    }
    
    .product-image {
      display: block;
      width: 100%;
      height: 250px;
      overflow: hidden;
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s;
      }
      
      &:hover img {
        transform: scale(1.05);
      }
    }
    
    .product-details {
      padding: 1rem;
    }
    
    .product-name {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
      
      a {
        color: #333;
        text-decoration: none;
        
        &:hover {
          color: #007bff;
        }
      }
    }
    
    .product-description {
      color: #666;
      font-size: 0.9rem;
      margin-bottom: 0.5rem;
    }
    
    .product-rating {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 1rem;
      font-size: 0.9rem;
      
      .rating {
        color: #f59e0b;
        font-weight: bold;
      }
      
      .reviews {
        color: #666;
      }
    }
    
    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .product-price {
      font-size: 1.5rem;
      font-weight: bold;
      color: #007bff;
    }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() addToCart = new EventEmitter<Product>();
  
  onAddToCart(): void {
    this.addToCart.emit(this.product);
  }
}
