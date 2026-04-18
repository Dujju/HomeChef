import { createSlice } from "@reduxjs/toolkit";

const ownerSlice=createSlice({
    name:"owner",
    initialState:{
        myShopData:null,
        shopLoading:true
    },
    reducers:{
        setMyShopData:(state,action)=>{
            state.myShopData=action.payload
            state.shopLoading=false
        },
        setShopLoading:(state,action)=>{
            state.shopLoading=action.payload
        }
    }
})

export const {setMyShopData,setShopLoading}=ownerSlice.actions
export default ownerSlice.reducer
