import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";

const appStore = configureStore({
  reducer: {
    //store also have main big reucer kown as app reducer
    cart: cartReducer,
  },
});

export default appStore;
