import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  weight: number;
  cutType?: string;
  specialInstructions?: string;
  totalPrice: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  deliveryFee: number;
  orderType: 'delivery' | 'pickup';
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'out_for_delivery' | 'delivered' | 'cancelled';
  deliveryAddress?: string;
  pickupTime?: string;
  notes?: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  addresses: string[];
  isLoggedIn: boolean;
  isAdmin: boolean;
}

interface AppState {
  cart: CartItem[];
  orders: Order[];
  user: UserProfile;
  currentPage: string;
  selectedProduct: Product | null;
  selectedOrder: Order | null;
  orderType: 'delivery' | 'pickup';
}

type Action =
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_ITEM'; payload: { id: string; quantity?: number; weight?: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_PAGE'; payload: string }
  | { type: 'SET_SELECTED_PRODUCT'; payload: Product | null }
  | { type: 'SET_SELECTED_ORDER'; payload: Order | null }
  | { type: 'SET_ORDER_TYPE'; payload: 'delivery' | 'pickup' }
  | { type: 'PLACE_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { id: string; status: Order['status'] } }
  | { type: 'LOGIN'; payload: { name: string; phone: string; isAdmin?: boolean } }
  | { type: 'LOGOUT' }
  | { type: 'ADD_ADDRESS'; payload: string }
  | { type: 'SET_ORDERS'; payload: Order[] };

const initialState: AppState = {
  cart: [],
  orders: [],
  user: { name: '', phone: '', addresses: [], isLoggedIn: false, isAdmin: false },
  currentPage: 'home',
  selectedProduct: null,
  selectedOrder: null,
  orderType: 'delivery',
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingIndex = state.cart.findIndex(item => item.id === action.payload.id);
      if (existingIndex >= 0) {
        const newCart = [...state.cart];
        newCart[existingIndex] = action.payload;
        return { ...state, cart: newCart };
      }
      return { ...state, cart: [...state.cart, action.payload] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };
    case 'UPDATE_CART_ITEM': {
      const newCart = state.cart.map(item => {
        if (item.id === action.payload.id) {
          const newQuantity = action.payload.quantity ?? item.quantity;
          const newWeight = action.payload.weight ?? item.weight;
          const price = item.product.type === 'meat' && item.product.unit === 'كجم'
            ? item.product.price * newWeight
            : item.product.price * newQuantity;
          return { ...item, quantity: newQuantity, weight: newWeight, totalPrice: price };
        }
        return item;
      });
      return { ...state, cart: newCart };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'SET_SELECTED_PRODUCT':
      return { ...state, selectedProduct: action.payload };
    case 'SET_SELECTED_ORDER':
      return { ...state, selectedOrder: action.payload };
    case 'SET_ORDER_TYPE':
      return { ...state, orderType: action.payload };
    case 'PLACE_ORDER':
      return { ...state, orders: [action.payload, ...state.orders], cart: [] };
    case 'UPDATE_ORDER_STATUS': {
      const newOrders = state.orders.map(order =>
        order.id === action.payload.id ? { ...order, status: action.payload.status } : order
      );
      return { ...state, orders: newOrders };
    }
    case 'LOGIN':
      return { ...state, user: { ...state.user, name: action.payload.name, phone: action.payload.phone, isLoggedIn: true, isAdmin: action.payload.isAdmin || false } };
    case 'LOGOUT':
      return { ...state, user: { ...initialState.user }, currentPage: 'home' };
    case 'ADD_ADDRESS':
      return { ...state, user: { ...state.user, addresses: [...state.user.addresses, action.payload] } };
    case 'SET_ORDERS':
      return { ...state, orders: action.payload };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

export function getCartTotal(cart: CartItem[]) {
  return cart.reduce((sum, item) => sum + item.totalPrice, 0);
}

export function getDeliveryFee(subtotal: number, orderType: 'delivery' | 'pickup') {
  if (orderType === 'pickup') return 0;
  return subtotal >= 100 ? 0 : 15;
}
