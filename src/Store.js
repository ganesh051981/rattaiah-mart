
import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./cartSlice.js";
import cuponReducer from "./cuponSlice.js";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    cuponDetails: cuponReducer,
  },
});

export default store;
