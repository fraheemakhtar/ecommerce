import { createAction, props } from '@ngrx/store';
import { Product, ProductFilters } from '@core/models/product.model';

// Load Products
export const loadProducts = createAction(
  '[Products] Load Products',
  props<{ filters?: ProductFilters }>()
);

export const loadProductsSuccess = createAction(
  '[Products] Load Products Success',
  props<{ products: Product[] }>()
);

export const loadProductsFailure = createAction(
  '[Products] Load Products Failure',
  props<{ error: string }>()
);

// Load Single Product
export const loadProduct = createAction(
  '[Products] Load Product',
  props<{ id: string }>()
);

export const loadProductSuccess = createAction(
  '[Products] Load Product Success',
  props<{ product: Product }>()
);

export const loadProductFailure = createAction(
  '[Products] Load Product Failure',
  props<{ error: string }>()
);

// Load Categories
export const loadCategories = createAction('[Products] Load Categories');

export const loadCategoriesSuccess = createAction(
  '[Products] Load Categories Success',
  props<{ categories: string[] }>()
);

export const loadCategoriesFailure = createAction(
  '[Products] Load Categories Failure',
  props<{ error: string }>()
);

// Set Filters
export const setFilters = createAction(
  '[Products] Set Filters',
  props<{ filters: ProductFilters }>()
);

export const clearFilters = createAction('[Products] Clear Filters');
