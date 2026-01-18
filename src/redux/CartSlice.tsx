import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

export interface CartItem {
    id: string | number;
    price: number;
    quantity: number;
    totalPrice: number;
    [key: string]: any;
}

interface CartState {
    items: CartItem[];
    totalQuantity: number;
    totalPrice: number;
}

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
        totalQuantity: 0,
        totalPrice: 0
    } as CartState,
    reducers: {
        addItem(state, action) {
            const item = action.payload;
            const existingItem = state.items.find(i => i.id === item.id);
            state.totalQuantity++;
            state.totalPrice += item.price;
            if (!existingItem) {
                state.items.push({
                    ...item,
                    quantity: 1,
                    totalPrice: item.price
                });
            } else {
                existingItem.quantity++;
                existingItem.totalPrice += item.price;
            }
        },
        removeItem(state, action) {
            const id = action.payload;
            const item = state.items.find(i => i.id === id);
            if (!item) return;
            state.totalQuantity--;
            state.totalPrice -= item.totalPrice;
            state.items = state.items.filter(i => i.id !== id);
        },
        clearCart(state) {
            state.items = [];
            state.totalQuantity = 0;
            state.totalPrice = 0;
        },
        increaseQuantity(state, action) {
            const id = action.payload;
            const item = state.items.find(i => i.id === id);
            if (!item) return;
            item.quantity++;
            item.totalPrice += item.price;
            state.totalQuantity++;
            state.totalPrice += item.price;
        },
        decreaseQuantity(state, action) {
            const id = action.payload;
            const item = state.items.find(i => i.id === id);
            if (!item || item.quantity === 0) return;
            item.quantity--;
            item.totalPrice -= item.price;
            state.totalQuantity--;
            state.totalPrice -= item.price;
        }
    }
})

export const { addItem, removeItem, clearCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;