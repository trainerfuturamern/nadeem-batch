import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartItems: JSON.parse(localStorage.getItem("cartItems")) || [],
    products: JSON.parse(localStorage.getItem("products")) || [],
}

const cartSlice = createSlice({
    name:"cartSlice",
    initialState,
    reducers:{
        addToCart:(state, action)=>{

            const intemIndex = state.cartItems.findIndex((item) => item.id === action.payload.id);
            if(intemIndex !== -1){
                state.cartItems[intemIndex].quantity++;
            }else{
                 state.cartItems.push({...action.payload, quantity:1})
            }

            localStorage.setItem("cartItems", JSON.stringify(state.cartItems));

        },
        addProduct:(state, action)=>{

            state.products.push(action.payload)
            localStorage.setItem("products", JSON.stringify(state.products));

        },
        editProduct:(state, action)=>{

            const productIndex = state.products.findIndex((pr) => pr.id === action.payload.id);

            if(productIndex !== -1){
                state.products[productIndex] = action.payload;
                localStorage.setItem("products", JSON.stringify(state.products));
            }

        },
        deleteProduct:(state, action)=>{            

            const productIndex = state.products.findIndex((pr) => pr.id === action.payload);            

            if(productIndex !== -1){
                state.products.splice(productIndex, 1);
                localStorage.setItem("products", JSON.stringify(state.products));
            }

        },
    }
});


export const {addToCart, addProduct, editProduct, deleteProduct} = cartSlice.actions;
export default cartSlice.reducer;