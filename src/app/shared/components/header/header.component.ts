import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '@core/models/user.model';
import { selectUser, selectIsAuthenticated } from '../../../store/auth/auth.selectors';
import { selectCartTotalItems } from '../../../store/cart/cart.selectors';
import { logout } from '../../../store/auth/auth.actions';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header class="header">
      <div class="container">
        <nav class="navbar">
          <div class="navbar-brand">
            <a routerLink="/" class="logo">E-Commerce</a>
          </div>
          
          <div class="navbar-menu">
            <a routerLink="/products" class="nav-link">Products</a>
            
            @if (isAuthenticated$ | async) {
              <a routerLink="/cart" class="nav-link cart-link">
                Cart
                @if ((cartItemCount$ | async)! > 0) {
                  <span class="cart-badge">{{ cartItemCount$ | async }}</span>
                }
              </a>
              <a routerLink="/profile" class="nav-link">Profile</a>
              <button (click)="onLogout()" class="btn btn-secondary">Logout</button>
            } @else {
              <a routerLink="/auth/login" class="nav-link">Login</a>
              <a routerLink="/auth/register" class="btn btn-primary">Register</a>
            }
          </div>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .header {
      background: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      padding: 1rem 0;
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .logo {
      font-size: 1.5rem;
      font-weight: bold;
      color: #007bff;
      text-decoration: none;
    }
    
    .navbar-menu {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
    
    .nav-link {
      text-decoration: none;
      color: #333;
      font-weight: 500;
      transition: color 0.3s;
      position: relative;
      
      &:hover {
        color: #007bff;
      }
    }
    
    .cart-link {
      position: relative;
    }
    
    .cart-badge {
      position: absolute;
      top: -8px;
      right: -12px;
      background: #dc3545;
      color: white;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: bold;
    }
  `]
})
export class HeaderComponent {
  private store = inject(Store);
  private router = inject(Router);
  
  user$: Observable<User | null> = this.store.select(selectUser);
  isAuthenticated$: Observable<boolean> = this.store.select(selectIsAuthenticated);
  cartItemCount$: Observable<number> = this.store.select(selectCartTotalItems);
  
  onLogout(): void {
    this.store.dispatch(logout());
  }
}
