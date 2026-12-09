import { createSlice } from "@reduxjs/toolkit";

const savedUsers=JSON.parse(localStorage.getItem('allusers')) || [];
export const signupSLice=createSlice({
    name:'signup',
    initialState:{
        isLoggedin:false,
        currentuser:null,
        user:savedUsers,
    },
    reducers:{
        login:(state,action)=>{
            const {email, password}=action.payload;
            const foundUser=state.user.find(u=>u.email===email && u.password===password);
            if(foundUser){
                state.currentuser=foundUser;
                state.isLoggedin=true;
            }else{
                alert('Invalid Credientials')
            }
        },
        createAccount:(state,action)=>{
            const {name,email,password}=action.payload
            const newUser={
                id:Date.now(),
                name,
                email,
                password,
            }
            state.user.push(newUser);
          localStorage.setItem('allusers',JSON.stringify(state.user))
        
        },
        logout:(state,action)=>{
           state.isLoggedin=false;
           state.currentuser=null
        }
    }
})

export const {login,createAccount,logout}=signupSLice.actions;
export default signupSLice.reducer
