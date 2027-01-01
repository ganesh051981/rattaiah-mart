
import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./cartSlice";
import cuponReducer from "./cuponSlice";
import OrdersReducer from "./OrdersSlice";

const store = configureStore({
  reducer: {
    cart: cartReducers,
    cuponDetails: cuponReducer,
    orders: OrdersReducer,
  },
});

export default store;
