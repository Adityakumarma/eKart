import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./ProductSlice"
import WishlistSlice from "./WishlistSlice";
import CartSlice from "./CartSlice";

const CartStore = configureStore({
    reducer:{
        productReducer : productSlice,
        wishlistReducer : WishlistSlice,
        CartReducer : CartSlice

    }
})

export default CartStore
