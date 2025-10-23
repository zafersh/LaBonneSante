import { configureStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import cartReducer from './slices/cartSlice';
// import productsReducer from './slices/productsSlice' // optional

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    // products: productsReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();