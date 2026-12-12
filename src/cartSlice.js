import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: [],

  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.find(
        (item) => item.name === action.payload.name
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        const finalObject = {
          ...action.payload,
          quantity: 1
        };

        state.push(finalObject);
      }
    },

    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.name !== action.payload
      );
    },

    increaseQuantity: (state, action) => {
      const item = state.find(
        (item) => item.name === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.find(
        (item) => item.name === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    clearCart: () => {
      return [];
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
