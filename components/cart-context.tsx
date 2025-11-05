/* eslint-disable no-console */
"use client";

import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import type { Product } from "@/lib/products";

type CartItem = {
  product: Product;
  quantity: number;
  chosenSize?: string;
  chosenColor?: string;
};

type CartState = {
  items: CartItem[];
};

type Action =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: { productId: string; chosenSize?: string; chosenColor?: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; quantity: number; chosenSize?: string; chosenColor?: string } }
  | { type: "CLEAR_CART" };

type CartContextValue = {
  state: CartState;
  addItem: (item: CartItem) => void;
  removeItem: (args: { productId: string; chosenSize?: string; chosenColor?: string }) => void;
  updateQuantity: (args: { productId: string; quantity: number; chosenSize?: string; chosenColor?: string }) => void;
  clearCart: () => void;
  subtotal: number;
  totalItems: number;
};

const initialState: CartState = {
  items: []
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

function cartReducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, chosenColor, chosenSize, quantity } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.chosenColor === chosenColor &&
          item.chosenSize === chosenSize
      );

      if (existingIndex >= 0) {
        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + quantity
        };
        return { items: updatedItems };
      }

      return {
        items: [...state.items, action.payload]
      };
    }
    case "REMOVE_ITEM": {
      return {
        items: state.items.filter(
          (item) =>
            !(
              item.product.id === action.payload.productId &&
              item.chosenSize === action.payload.chosenSize &&
              item.chosenColor === action.payload.chosenColor
            )
        )
      };
    }
    case "UPDATE_QUANTITY": {
      const updatedItems = state.items.map((item) => {
        if (
          item.product.id === action.payload.productId &&
          item.chosenSize === action.payload.chosenSize &&
          item.chosenColor === action.payload.chosenColor
        ) {
          return {
            ...item,
            quantity: action.payload.quantity
          };
        }
        return item;
      });
      return { items: updatedItems };
    }
    case "CLEAR_CART":
      return initialState;
    default:
      return state;
  }
}

const STORAGE_KEY = "aura-threads-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, () => {
    if (typeof window === "undefined") {
      return initialState;
    }
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored) as CartState;
      }
      return initialState;
    } catch (error) {
      console.warn("Failed to parse cart from storage", error);
      return initialState;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = state.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      state,
      addItem: (item) => dispatch({ type: "ADD_ITEM", payload: item }),
      removeItem: (args) => dispatch({ type: "REMOVE_ITEM", payload: args }),
      updateQuantity: (args) => dispatch({ type: "UPDATE_QUANTITY", payload: args }),
      clearCart: () => dispatch({ type: "CLEAR_CART" }),
      subtotal,
      totalItems
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
