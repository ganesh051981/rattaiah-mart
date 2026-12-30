
import { createSlice } from "@reduxjs/toolkit";
import { coupons } from "./cupon";

const cuponSlice = createSlice({
  name: "cupon",

  initialState: {
    code: "",
    discount: 0,
    applied: false,
    message: "",
  },

  reducers: {
    applyCupon: (state, action) => {
      const finalCuponCode = action.payload.trim().toUpperCase();

      if (coupons[finalCuponCode] !== undefined) {
        state.code = finalCuponCode;
        state.discount = coupons[finalCuponCode];
        state.applied = true;
        state.message = `Coupon "${finalCuponCode}" applied! You got ${coupons[finalCuponCode]}% off.`;
      } else {
        state.code = "";
        state.discount = 0;
        state.applied = false;
        state.message = "Invalid coupon code.";
      }
    },

    resetCoupon: (state) => {
      state.code = "";
      state.discount = 0;
      state.applied = false;
      state.message = "";
    },
  },
});

export const { applyCupon, resetCoupon } = cuponSlice.actions;

export default cuponSlice.reducer;