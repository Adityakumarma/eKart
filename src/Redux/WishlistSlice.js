import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState : [],
    reducers : {
        // add to wishlist 
        addtoWishlist : (state, action)=>{
            state.push(action.payload)
        },
        // remove from wishlist
        removewishlistItem : (state, action)=>{
            return state.filter(item=>item.id !=action.payload)
        }
    }

})
export const {addtoWishlist,removewishlistItem} = wishlistSlice.actions
export default wishlistSlice.reducer