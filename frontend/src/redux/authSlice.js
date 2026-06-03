import {createSlice} from "@reduxjs/toolkit";

const authSlice = createSlice({
    name:"authSlice",
    initialState:{
        users: JSON.parse(localStorage.getItem("users")) || [],
        user:JSON.parse(localStorage.getItem("user")) || null,
        isAuthenticated:JSON.parse(localStorage.getItem("isAuthenticated")) || false
    },
    reducers:{
        registerUser:(state, action)=>{ //action = {payload:{}}
            state.users.push(action.payload);
            localStorage.setItem("users", JSON.stringify(state.users));
        },
        userLogin:(state, action)=>{ //action = {payload:{}}
            state.user = action.payload;
            state.isAuthenticated = true;
            localStorage.setItem("user", JSON.stringify(state.user));
            localStorage.setItem("isAuthenticated", JSON.stringify(state.isAuthenticated));
        },
        userLogout:(state)=>{ //action = {payload:{}}
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem("user");
            localStorage.removeItem("isAuthenticated");
        },
        changeUserRole:(state, action)=>{ //action = {payload:{}}

            const userIndex = state.users.findIndex((u) => u.id === action.payload.id);            

            if(userIndex !== -1){
                state.users[userIndex].role = action.payload.role;
                localStorage.setItem("users", JSON.stringify(state.users));
            }

            
        },

    }
});


export const {registerUser, userLogin, userLogout, changeUserRole} = authSlice.actions;
export default authSlice.reducer;