import { createSlice } from "@reduxjs/toolkit";

const OrdersSlice = createSlice({
  name: "orders",
  initialState: [],
  reducers: {
    addOrder: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addOrder } = OrdersSlice.actions;

export default OrdersSlice.reducer;
