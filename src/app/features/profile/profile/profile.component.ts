import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '@core/models/user.model';
import { Order } from '@core/models/order.model';
import { OrderService } from '@core/services/order.service';
import { selectUser } from '../../../store/auth/auth.selectors';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, LoadingSpinnerComponent],
  template: `
    <div class="container">
      <h1>My Profile</h1>
      
      @if (user$ | async; as user) {
        <div class="profile-layout">
          <aside class="profile-sidebar">
            <div class="profile-card">
              <div class="profile-avatar">
                <span>{{ user.name.charAt(0).toUpperCase() }}</span>
              </div>
              <h2>{{ user.name }}</h2>
              <p class="profile-email">{{ user.email }}</p>
              <p class="profile-role">{{ user.role }}</p>
            </div>
          </aside>
          
          <main class="profile-main">
            <div class="orders-section">
              <h2>Order History</h2>
              
              @if (loading) {
                <app-loading-spinner message="Loading orders..."></app-loading-spinner>
              } @else if (orders.length === 0) {
                <div class="no-orders">
                  <p>No orders yet</p>
                  <a href="/products" class="btn btn-primary">Start Shopping</a>
                </div>
              } @else {
                <div class="orders-list">
                  @for (order of orders; track order.id) {
                    <div class="order-card">
                      <div class="order-header">
                        <div>
                          <h3>Order #{{ order.id }}</h3>
                          <p class="order-date">{{ order.createdAt | date:'medium' }}</p>
                        </div>
                        <span [class]="'order-status status-' + order.status">
                          {{ order.status }}
                        </span>
                      </div>
                      
                      <div class="order-items">
                        @for (item of order.items; track item.product.id) {
                          <div class="order-item">
                            <img [src]="item.product.image" [alt]="item.product.name" />
                            <div class="item-details">
                              <p class="item-name">{{ item.product.name }}</p>
                              <p class="item-quantity">Quantity: {{ item.quantity }}</p>
                            </div>
                            <p class="item-price">\${{ (item.product.price * item.quantity).toFixed(2) }}</p>
                          </div>
                        }
                      </div>
                      
                      <div class="order-footer">
                        <div class="order-total">
                          <span>Total:</span>
                          <span class="total-amount">\${{ order.totalAmount.toFixed(2) }}</span>
                        </div>
                        
                        @if (order.status === 'pending' || order.status === 'processing') {
                          <button (click)="cancelOrder(order.id)" class="btn btn-danger">
                            Cancel Order
                          </button>
                        }
                      </div>
                      
                      <div class="shipping-address">
                        <h4>Shipping Address</h4>
                        <p>{{ order.shippingAddress.fullName }}</p>
                        <p>{{ order.shippingAddress.address }}</p>
                        <p>
                          {{ order.shippingAddress.city }}, 
                          {{ order.shippingAddress.state }} 
                          {{ order.shippingAddress.zipCode }}
                        </p>
                        <p>{{ order.shippingAddress.country }}</p>
                        <p>{{ order.shippingAddress.phone }}</p>
                      </div>
                    </div>
                  }
                </div>
              }
            </div>
          </main>
        </div>
      }
    </div>
  `,
  styles: [`
    h1 {
      margin-bottom: 2rem;
      color: #333;
    }
    
    .profile-layout {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: 2rem;
    }
    
    .profile-sidebar {
      position: sticky;
      top: 100px;
      height: fit-content;
    }
    
    .profile-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      text-align: center;
    }
    
    .profile-avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3rem;
      font-weight: bold;
      margin: 0 auto 1.5rem;
    }
    
    .profile-card h2 {
      margin-bottom: 0.5rem;
      color: #333;
    }
    
    .profile-email {
      color: #666;
      margin-bottom: 0.5rem;
    }
    
    .profile-role {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      background: #007bff;
      color: white;
      border-radius: 20px;
      font-size: 0.9rem;
      text-transform: capitalize;
    }
    
    .orders-section {
      h2 {
        margin-bottom: 1.5rem;
        color: #333;
      }
    }
    
    .no-orders {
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
    
    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    
    .order-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #eee;
      
      h3 {
        margin-bottom: 0.5rem;
        color: #333;
      }
      
      .order-date {
        color: #666;
        font-size: 0.9rem;
      }
    }
    
    .order-status {
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 500;
      text-transform: capitalize;
      
      &.status-pending {
        background: #fff3cd;
        color: #856404;
      }
      
      &.status-processing {
        background: #cfe2ff;
        color: #084298;
      }
      
      &.status-shipped {
        background: #cff4fc;
        color: #055160;
      }
      
      &.status-delivered {
        background: #d1e7dd;
        color: #0f5132;
      }
      
      &.status-cancelled {
        background: #f8d7da;
        color: #842029;
      }
    }
    
    .order-items {
      margin-bottom: 1.5rem;
    }
    
    .order-item {
      display: grid;
      grid-template-columns: 60px 1fr auto;
      gap: 1rem;
      align-items: center;
      padding: 1rem 0;
      border-bottom: 1px solid #eee;
      
      &:last-child {
        border-bottom: none;
      }
      
      img {
        width: 60px;
        height: 60px;
        object-fit: cover;
        border-radius: 4px;
      }
      
      .item-details {
        .item-name {
          font-weight: 500;
          margin-bottom: 0.25rem;
        }
        
        .item-quantity {
          font-size: 0.9rem;
          color: #666;
        }
      }
      
      .item-price {
        font-weight: bold;
        color: #333;
      }
    }
    
    .order-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1rem;
      border-top: 1px solid #eee;
      margin-bottom: 1rem;
    }
    
    .order-total {
      font-size: 1.2rem;
      font-weight: bold;
      color: #333;
      
      .total-amount {
        color: #007bff;
        margin-left: 1rem;
      }
    }
    
    .shipping-address {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 4px;
      
      h4 {
        margin-bottom: 0.5rem;
        color: #333;
      }
      
      p {
        margin-bottom: 0.25rem;
        color: #666;
        font-size: 0.9rem;
      }
    }
    
    @media (max-width: 968px) {
      .profile-layout {
        grid-template-columns: 1fr;
      }
      
      .profile-sidebar {
        position: static;
      }
    }
  `]
})
export class ProfileComponent implements OnInit {
  private store = inject(Store);
  private orderService = inject(OrderService);
  
  user$: Observable<User | null> = this.store.select(selectUser);
  orders: Order[] = [];
  loading: boolean = true;
  
  ngOnInit(): void {
    this.loadOrders();
  }
  
  loadOrders(): void {
    this.loading = true;
    this.orderService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load orders', error);
        this.loading = false;
      }
    });
  }
  
  cancelOrder(orderId: string): void {
    if (confirm('Are you sure you want to cancel this order?')) {
      this.orderService.cancelOrder(orderId).subscribe({
        next: () => {
          this.loadOrders();
          alert('Order cancelled successfully');
        },
        error: (error) => {
          console.error('Failed to cancel order', error);
          alert('Failed to cancel order');
        }
      });
    }
  }
}
