import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartItems:[]
}

 const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        AddToCart: (state, action) => {

            state.cartItems.push(action.payload)
        },

        RemoveFromCart: (state, action) => {

            state.cartItems = state.cartItems.filter(
                (item) => item.id !== action.payload.id
            )

        }

    }
})

export const { AddToCart, RemoveFromCart } = cartSlice.actions;
export default cartSlice.reducer;
