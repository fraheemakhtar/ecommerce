import { createReducer, on } from '@ngrx/store';
import { Cart, CartItem } from '@core/models/cart.model';
import * as CartActions from './cart.actions';

export interface CartState {
  cart: Cart;
}

const initialCart: Cart = {
  items: [],
  totalItems: 0,
  totalPrice: 0
};

export const initialState: CartState = {
  cart: initialCart
};

export const cartReducer = createReducer(
  initialState,
  
  // Add to Cart
  on(CartActions.addToCart, (state, { product, quantity }) => {
    const existingItemIndex = state.cart.items.findIndex(
      item => item.product.id === product.id
    );
    
    let updatedItems: CartItem[];
    
    if (existingItemIndex > -1) {
      updatedItems = state.cart.items.map((item, index) =>
        index === existingItemIndex
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      updatedItems = [...state.cart.items, { product, quantity }];
    }
    
    const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = updatedItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    
    return {
      ...state,
      cart: {
        items: updatedItems,
        totalItems,
        totalPrice
      }
    };
  }),
  
  // Remove from Cart
  on(CartActions.removeFromCart, (state, { productId }) => {
    const updatedItems = state.cart.items.filter(
      item => item.product.id !== productId
    );
    
    const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = updatedItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    
    return {
      ...state,
      cart: {
        items: updatedItems,
        totalItems,
        totalPrice
      }
    };
  }),
  
  // Update Quantity
  on(CartActions.updateQuantity, (state, { productId, quantity }) => {
    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      const updatedItems = state.cart.items.filter(
        item => item.product.id !== productId
      );
      
      const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalPrice = updatedItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      
      return {
        ...state,
        cart: {
          items: updatedItems,
          totalItems,
          totalPrice
        }
      };
    }
    
    const updatedItems = state.cart.items.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    
    const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = updatedItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    
    return {
      ...state,
      cart: {
        items: updatedItems,
        totalItems,
        totalPrice
      }
    };
  }),
  
  // Clear Cart
  on(CartActions.clearCart, () => initialState),
  
  // Load Cart
  on(CartActions.loadCartSuccess, (state, { cart }) => ({
    ...state,
    cart
  }))
);
