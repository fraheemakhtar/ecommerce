import { createAction, props } from '@ngrx/store';
import { Product } from '@core/models/product.model';
import { Cart } from '@core/models/cart.model';

// Add to Cart
export const addToCart = createAction(
  '[Cart] Add To Cart',
  props<{ product: Product; quantity: number }>()
);

// Remove from Cart
export const removeFromCart = createAction(
  '[Cart] Remove From Cart',
  props<{ productId: string }>()
);

// Update Quantity
export const updateQuantity = createAction(
  '[Cart] Update Quantity',
  props<{ productId: string; quantity: number }>()
);

// Clear Cart
export const clearCart = createAction('[Cart] Clear Cart');

// Load Cart
export const loadCart = createAction('[Cart] Load Cart');

export const loadCartSuccess = createAction(
  '[Cart] Load Cart Success',
  props<{ cart: Cart }>()
);
