import axios from 'axios'
import React, { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setMyShopData, setShopLoading } from '../redux/ownerSlice'

function useGetMyshop() {
    const dispatch=useDispatch()
  useEffect(()=>{
  const fetchShop=async () => {
    try {
           const result=await axios.get(`${serverUrl}/api/shop/get-my`,{withCredentials:true})
            dispatch(setMyShopData(result.data))
    } catch (error) {
        dispatch(setShopLoading(false))
        console.log(error)
    }
}
  fetchShop()
  },[])
}

export default useGetMyshop
