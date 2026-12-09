import { configureStore } from "@reduxjs/toolkit";
import signupReducer from './SignupSlice' 
export const store=configureStore({
    reducer:{
       signup:signupReducer,
    }
})