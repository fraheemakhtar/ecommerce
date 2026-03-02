import { Injectable, inject } from '@angular/core';
import { loadStripe, Stripe, StripeElements, StripeCardElement } from '@stripe/stripe-js';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';

export interface PaymentIntent {
  clientSecret: string;
  amount: number;
}

export interface PaymentResult {
  success: boolean;
  paymentIntentId?: string;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private http = inject(HttpClient);
  private stripePromise: Promise<Stripe | null>;
  private apiUrl = `${environment.apiUrl}/payments`;

  constructor() {
    this.stripePromise = loadStripe(environment.stripePublicKey);
  }

  createPaymentIntent(amount: number): Observable<PaymentIntent> {
    return this.http.post<PaymentIntent>(`${this.apiUrl}/create-intent`, { amount });
  }

  async confirmCardPayment(
    clientSecret: string,
    cardElement: StripeCardElement,
    billingDetails: any
  ): Promise<PaymentResult> {
    const stripe = await this.stripePromise;
    
    if (!stripe) {
      return { success: false, error: 'Stripe failed to initialize' };
    }

    try {
      const { paymentIntent, error } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: billingDetails
        }
      });

      if (error) {
        return { success: false, error: error.message };
      }

      if (paymentIntent && paymentIntent.status === 'succeeded') {
        return { success: true, paymentIntentId: paymentIntent.id };
      }

      return { success: false, error: 'Payment failed' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  async getStripe(): Promise<Stripe | null> {
    return this.stripePromise;
  }
}
