import { Component, inject, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { StripeCardElement } from '@stripe/stripe-js';
import { Cart } from '@core/models/cart.model';
import { ShippingAddress } from '@core/models/order.model';
import { PaymentService } from '@core/services/payment.service';
import { OrderService } from '@core/services/order.service';
import { selectCart } from '../../../store/cart/cart.selectors';
import { clearCart } from '../../../store/cart/cart.actions';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LoadingSpinnerComponent],
  template: `
    <div class="container">
      <h1>Checkout</h1>
      
      <div class="checkout-layout">
        <div class="checkout-form">
          <form [formGroup]="checkoutForm" (ngSubmit)="onSubmit()">
            <!-- Shipping Address Section -->
            <div class="form-section">
              <h2>Shipping Address</h2>
              
              <div class="form-group">
                <label for="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  formControlName="fullName"
                  placeholder="John Doe"
                />
              </div>
              
              <div class="form-group">
                <label for="address">Address</label>
                <input
                  id="address"
                  type="text"
                  formControlName="address"
                  placeholder="123 Main St"
                />
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="city">City</label>
                  <input
                    id="city"
                    type="text"
                    formControlName="city"
                    placeholder="New York"
                  />
                </div>
                
                <div class="form-group">
                  <label for="state">State</label>
                  <input
                    id="state"
                    type="text"
                    formControlName="state"
                    placeholder="NY"
                  />
                </div>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="zipCode">ZIP Code</label>
                  <input
                    id="zipCode"
                    type="text"
                    formControlName="zipCode"
                    placeholder="10001"
                  />
                </div>
                
                <div class="form-group">
                  <label for="country">Country</label>
                  <input
                    id="country"
                    type="text"
                    formControlName="country"
                    placeholder="USA"
                  />
                </div>
              </div>
              
              <div class="form-group">
                <label for="phone">Phone</label>
                <input
                  id="phone"
                  type="tel"
                  formControlName="phone"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>
            
            <!-- Payment Section -->
            <div class="form-section">
              <h2>Payment Information</h2>
              
              <div class="card-element-container">
                <div #cardElement class="card-element"></div>
              </div>
              
              @if (paymentError) {
                <div class="alert alert-error">{{ paymentError }}</div>
              }
            </div>
            
            @if (processing) {
              <app-loading-spinner message="Processing payment..."></app-loading-spinner>
            } @else {
              <button 
                type="submit" 
                class="btn btn-primary btn-large btn-block"
                [disabled]="checkoutForm.invalid || !cardElementReady"
              >
                Place Order - \${{ ((cart$ | async)?.totalPrice ?? 0) * 1.1 | number:'1.2-2' }}
              </button>
            }
          </form>
        </div>
        
        <aside class="order-summary">
          @if (cart$ | async; as cart) {
            <div class="summary-card">
              <h2>Order Summary</h2>
              
              <div class="order-items">
                @for (item of cart.items; track item.product.id) {
                  <div class="order-item">
                    <img [src]="item.product.image" [alt]="item.product.name" />
                    <div class="item-info">
                      <p class="item-name">{{ item.product.name }}</p>
                      <p class="item-quantity">Qty: {{ item.quantity }}</p>
                    </div>
                    <p class="item-price">\${{ (item.product.price * item.quantity).toFixed(2) }}</p>
                  </div>
                }
              </div>
              
              <div class="summary-totals">
                <div class="summary-row">
                  <span>Subtotal</span>
                  <span>\${{ cart.totalPrice.toFixed(2) }}</span>
                </div>
                
                <div class="summary-row">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                
                <div class="summary-row">
                  <span>Tax (10%)</span>
                  <span>\${{ (cart.totalPrice * 0.1).toFixed(2) }}</span>
                </div>
                
                <hr />
                
                <div class="summary-row total">
                  <span>Total</span>
                  <span>\${{ (cart.totalPrice * 1.1).toFixed(2) }}</span>
                </div>
              </div>
            </div>
          }
        </aside>
      </div>
    </div>
  `,
  styles: [`
    h1 {
      margin-bottom: 2rem;
      color: #333;
    }
    
    .checkout-layout {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 2rem;
    }
    
    .checkout-form {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .form-section {
      margin-bottom: 2rem;
      
      h2 {
        margin-bottom: 1.5rem;
        color: #333;
        font-size: 1.3rem;
      }
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    
    .card-element-container {
      background: white;
      padding: 1rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      margin-bottom: 1rem;
    }
    
    .card-element {
      min-height: 40px;
    }
    
    .btn-large {
      padding: 1rem 2rem;
      font-size: 1.1rem;
    }
    
    .btn-block {
      width: 100%;
      margin-top: 1rem;
    }
    
    .alert {
      padding: 1rem;
      border-radius: 4px;
      margin-bottom: 1rem;
    }
    
    .alert-error {
      background: #fee;
      color: #c00;
      border: 1px solid #fcc;
    }
    
    .order-summary {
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
        font-size: 1.3rem;
      }
    }
    
    .order-items {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 1.5rem;
      max-height: 400px;
      overflow-y: auto;
    }
    
    .order-item {
      display: grid;
      grid-template-columns: 60px 1fr auto;
      gap: 1rem;
      align-items: center;
      padding-bottom: 1rem;
      border-bottom: 1px solid #eee;
      
      img {
        width: 60px;
        height: 60px;
        object-fit: cover;
        border-radius: 4px;
      }
      
      .item-info {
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
    
    .summary-totals {
      .summary-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.75rem;
        
        &.total {
          font-size: 1.2rem;
          font-weight: bold;
          color: #333;
        }
      }
      
      hr {
        border: none;
        border-top: 1px solid #ddd;
        margin: 1rem 0;
      }
    }
    
    @media (max-width: 968px) {
      .checkout-layout {
        grid-template-columns: 1fr;
      }
      
      .order-summary {
        position: static;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CheckoutComponent implements OnInit, AfterViewInit {
  @ViewChild('cardElement') cardElement!: ElementRef;
  
  private fb = inject(FormBuilder);
  private store = inject(Store);
  private router = inject(Router);
  private paymentService = inject(PaymentService);
  private orderService = inject(OrderService);
  
  cart$: Observable<Cart> = this.store.select(selectCart);
  
  checkoutForm: FormGroup = this.fb.group({
    fullName: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    zipCode: ['', Validators.required],
    country: ['', Validators.required],
    phone: ['', Validators.required]
  });
  
  cardElementInstance: StripeCardElement | null = null;
  cardElementReady: boolean = false;
  processing: boolean = false;
  paymentError: string | null = null;
  
  async ngOnInit(): Promise<void> {
    // Check if cart is empty
    this.cart$.subscribe(cart => {
      if (cart.items.length === 0) {
        this.router.navigate(['/cart']);
      }
    });
  }
  
  async ngAfterViewInit(): Promise<void> {
    await this.setupStripe();
  }
  
  private async setupStripe(): Promise<void> {
    const stripe = await this.paymentService.getStripe();
    
    if (!stripe) {
      this.paymentError = 'Failed to load payment system';
      return;
    }
    
    const elements = stripe.elements();
    this.cardElementInstance = elements.create('card', {
      style: {
        base: {
          fontSize: '16px',
          color: '#333',
          '::placeholder': {
            color: '#aab7c4',
          },
        },
        invalid: {
          color: '#dc3545',
        },
      },
    });
    
    this.cardElementInstance.mount(this.cardElement.nativeElement);
    
    this.cardElementInstance.on('ready', () => {
      this.cardElementReady = true;
    });
    
    this.cardElementInstance.on('change', (event) => {
      this.paymentError = event.error ? event.error.message : null;
    });
  }
  
  async onSubmit(): Promise<void> {
    if (this.checkoutForm.invalid || !this.cardElementInstance) {
      return;
    }
    
    this.processing = true;
    this.paymentError = null;
    
    try {
      // Get cart
      const currentCart = await new Promise<Cart>((resolve) => {
        this.cart$.subscribe(c => resolve(c)).unsubscribe();
      });
      
      if (!currentCart || currentCart.items.length === 0) {
        throw new Error('Cart is empty');
      }
      
      // Create payment intent
      const totalAmount = Math.round(currentCart.totalPrice * 1.1 * 100); // Amount in cents
      const { clientSecret } = await this.paymentService.createPaymentIntent(totalAmount).toPromise() as any;
      
      // Confirm payment
      const billingDetails = {
        name: this.checkoutForm.value.fullName,
        address: {
          line1: this.checkoutForm.value.address,
          city: this.checkoutForm.value.city,
          state: this.checkoutForm.value.state,
          postal_code: this.checkoutForm.value.zipCode,
          country: this.checkoutForm.value.country,
        },
        phone: this.checkoutForm.value.phone,
      };
      
      const paymentResult = await this.paymentService.confirmCardPayment(
        clientSecret,
        this.cardElementInstance,
        billingDetails
      );
      
      if (!paymentResult.success) {
        this.paymentError = paymentResult.error || 'Payment failed';
        this.processing = false;
        return;
      }
      
      // Create order
      const shippingAddress: ShippingAddress = this.checkoutForm.value;
      await this.orderService.createOrder(currentCart, shippingAddress).toPromise();
      
      // Clear cart
      this.store.dispatch(clearCart());
      
      // Navigate to success page
      alert('Order placed successfully!');
      this.router.navigate(['/profile']);
      
    } catch (error: any) {
      this.paymentError = error.message || 'An error occurred';
      this.processing = false;
    }
  }
}
