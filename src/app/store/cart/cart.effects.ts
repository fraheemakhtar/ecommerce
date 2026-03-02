import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap } from 'rxjs/operators';
import { CartService } from '@core/services/cart.service';
import * as CartActions from './cart.actions';

@Injectable()
export class CartEffects {
  private actions$ = inject(Actions);
  private cartService = inject(CartService);

  addToCart$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(CartActions.addToCart),
        tap(({ product, quantity }) => {
          this.cartService.addToCart(product, quantity);
        })
      ),
    { dispatch: false }
  );

  removeFromCart$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(CartActions.removeFromCart),
        tap(({ productId }) => {
          this.cartService.removeFromCart(productId);
        })
      ),
    { dispatch: false }
  );

  updateQuantity$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(CartActions.updateQuantity),
        tap(({ productId, quantity }) => {
          this.cartService.updateQuantity(productId, quantity);
        })
      ),
    { dispatch: false }
  );

  clearCart$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(CartActions.clearCart),
        tap(() => {
          this.cartService.clearCart();
        })
      ),
    { dispatch: false }
  );
}
