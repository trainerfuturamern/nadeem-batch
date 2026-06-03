import {configureStore} from "@reduxjs/toolkit";
import authState from "./authSlice";
import cartState from "./cartSlice";

const store = configureStore({
    reducer:{
        authState,
        cartState,
    }
});

export default store;