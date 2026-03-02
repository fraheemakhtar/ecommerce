import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Cart, CartItem } from '@core/models/cart.model';
import { selectCart } from '../../../store/cart/cart.selectors';
import { removeFromCart, updateQuantity, clearCart } from '../../../store/cart/cart.actions';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <h1>Shopping Cart</h1>
      
      @if (cart$ | async; as cart) {
        @if (cart.items.length === 0) {
          <div class="empty-cart">
            <p>Your cart is empty</p>
            <a routerLink="/products" class="btn btn-primary">Continue Shopping</a>
          </div>
        } @else {
          <div class="cart-layout">
            <div class="cart-items">
              @for (item of cart.items; track item.product.id) {
              <div class="cart-item">
                <img [src]="item.product.image" [alt]="item.product.name" class="item-image" />
                
                <div class="item-details">
                  <h3>
                    <a [routerLink]="['/products', item.product.id]">{{ item.product.name }}</a>
                  </h3>
                  <p class="item-category">{{ item.product.category }}</p>
                  <p class="item-price">\${{ item.product.price.toFixed(2) }}</p>
                </div>
                
                <div class="item-quantity">
                  <label>Quantity:</label>
                  <div class="quantity-controls">
                    <button 
                      (click)="updateItemQuantity(item.product.id, item.quantity - 1)"
                      [disabled]="item.quantity <= 1"
                    >
                      -
                    </button>
                    <span class="quantity">{{ item.quantity }}</span>
                    <button 
                      (click)="updateItemQuantity(item.product.id, item.quantity + 1)"
                      [disabled]="item.quantity >= item.product.stock"
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <div class="item-total">
                  <p class="total-label">Total:</p>
                  <p class="total-price">\${{ (item.product.price * item.quantity).toFixed(2) }}</p>
                </div>
                
                <button 
                  (click)="removeItem(item.product.id)" 
                  class="btn-remove"
                  title="Remove item"
                >
                  ×
                </button>
              </div>
            }
            
            <div class="cart-actions">
              <button (click)="onClearCart()" class="btn btn-danger">Clear Cart</button>
              <a routerLink="/products" class="btn btn-secondary">Continue Shopping</a>
            </div>
          </div>
          
          <aside class="cart-summary">
            <div class="summary-card">
              <h2>Order Summary</h2>
              
              <div class="summary-row">
                <span>Items ({{ cart.totalItems }})</span>
                <span>\${{ cart.totalPrice.toFixed(2) }}</span>
              </div>
              
              <div class="summary-row">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              
              <div class="summary-row">
                <span>Tax</span>
                <span>\${{ (cart.totalPrice * 0.1).toFixed(2) }}</span>
              </div>
              
              <hr />
              
              <div class="summary-row total">
                <span>Total</span>
                <span>\${{ (cart.totalPrice * 1.1).toFixed(2) }}</span>
              </div>
              
              <a routerLink="/checkout" class="btn btn-primary btn-block">
                Proceed to Checkout
              </a>
            </div>
          </aside>
        </div>
        }
      }
    </div>
  `,
  styles: [`
    h1 {
      margin-bottom: 2rem;
      color: #333;
    }
    
    .empty-cart {
      text-align: center;
      padding: 4rem 2rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      
      p {
        font-size: 1.2rem;
        color: #666;
        margin-bottom: 2rem;
      }
    }
    
    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 2rem;
    }
    
    .cart-items {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .cart-item {
      display: grid;
      grid-template-columns: 100px 1fr auto auto auto;
      gap: 1.5rem;
      align-items: center;
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      position: relative;
    }
    
    .item-image {
      width: 100px;
      height: 100px;
      object-fit: cover;
      border-radius: 4px;
    }
    
    .item-details {
      h3 {
        margin-bottom: 0.5rem;
        
        a {
          color: #333;
          text-decoration: none;
          
          &:hover {
            color: #007bff;
          }
        }
      }
      
      .item-category {
        color: #666;
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
      }
      
      .item-price {
        font-weight: bold;
        color: #007bff;
      }
    }
    
    .item-quantity {
      label {
        display: block;
        margin-bottom: 0.5rem;
        font-size: 0.9rem;
        color: #666;
      }
    }
    
    .quantity-controls {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      
      button {
        width: 32px;
        height: 32px;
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
      
      .quantity {
        min-width: 30px;
        text-align: center;
        font-weight: 500;
      }
    }
    
    .item-total {
      text-align: right;
      
      .total-label {
        font-size: 0.9rem;
        color: #666;
        margin-bottom: 0.25rem;
      }
      
      .total-price {
        font-size: 1.2rem;
        font-weight: bold;
        color: #333;
      }
    }
    
    .btn-remove {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      width: 32px;
      height: 32px;
      border: none;
      background: #dc3545;
      color: white;
      border-radius: 50%;
      cursor: pointer;
      font-size: 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.3s;
      
      &:hover {
        background: #c82333;
      }
    }
    
    .cart-actions {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }
    
    .cart-summary {
      position: sticky;
      top: 100px;
      height: fit-content;
    }
    
    .summary-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      
      h2 {
        margin-bottom: 1.5rem;
        color: #333;
      }
    }
    
    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
      
      &.total {
        font-size: 1.2rem;
        font-weight: bold;
        color: #333;
      }
    }
    
    hr {
      border: none;
      border-top: 1px solid #ddd;
      margin: 1.5rem 0;
    }
    
    .btn-block {
      width: 100%;
      margin-top: 1.5rem;
    }
    
    @media (max-width: 968px) {
      .cart-layout {
        grid-template-columns: 1fr;
      }
      
      .cart-summary {
        position: static;
      }
      
      .cart-item {
        grid-template-columns: 80px 1fr;
        
        .item-quantity,
        .item-total {
          grid-column: 2;
        }
      }
    }
  `]
})
export class CartComponent {
  private store = inject(Store);
  
  cart$: Observable<Cart> = this.store.select(selectCart);
  
  updateItemQuantity(productId: string, quantity: number): void {
    this.store.dispatch(updateQuantity({ productId, quantity }));
  }
  
  removeItem(productId: string): void {
    this.store.dispatch(removeFromCart({ productId }));
  }
  
  onClearCart(): void {
    if (confirm('Are you sure you want to clear your cart?')) {
      this.store.dispatch(clearCart());
    }
  }
}
