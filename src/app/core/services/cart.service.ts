import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Cart, CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<Cart>(this.getInitialCart());
  public cart$ = this.cartSubject.asObservable();

  constructor() {
    this.loadCartFromStorage();
  }

  addToCart(product: Product, quantity: number = 1): void {
    const cart = this.cartSubject.value;
    const existingItemIndex = cart.items.findIndex(item => item.product.id === product.id);

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({ product, quantity });
    }

    this.updateCart(cart);
  }

  removeFromCart(productId: string): void {
    const cart = this.cartSubject.value;
    cart.items = cart.items.filter(item => item.product.id !== productId);
    this.updateCart(cart);
  }

  updateQuantity(productId: string, quantity: number): void {
    const cart = this.cartSubject.value;
    const item = cart.items.find(item => item.product.id === productId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.updateCart(cart);
      }
    }
  }

  clearCart(): void {
    this.updateCart(this.getInitialCart());
  }

  getCart(): Cart {
    return this.cartSubject.value;
  }

  private updateCart(cart: Cart): void {
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    this.cartSubject.next(cart);
    this.saveCartToStorage(cart);
  }

  private getInitialCart(): Cart {
    return {
      items: [],
      totalItems: 0,
      totalPrice: 0
    };
  }

  private saveCartToStorage(cart: Cart): void {
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  private loadCartFromStorage(): void {
    const cartStr = localStorage.getItem('cart');
    if (cartStr) {
      try {
        const cart = JSON.parse(cartStr);
        this.cartSubject.next(cart);
      } catch (e) {
        console.error('Failed to load cart from storage', e);
      }
    }
  }
}
