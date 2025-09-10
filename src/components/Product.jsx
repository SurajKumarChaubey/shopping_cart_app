import React, { useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {add , remove} from '../redux/slice/CartSlice'
import toast from "react-hot-toast" 
import { NavLink } from 'react-router-dom'



const Product = ({product} ) => {

  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
 

  const addToCart = () => { 
    dispatch(add(product))

    console.log(cart);
    toast.success("🛒 Item added to cart!")
    
    console.log("Cart mai data gaya")
  }

  const removeFromCart = () => {
     dispatch(remove(product.id))
     toast.error("❌ Item removed from cart")
     console.log("Data nikal diya bhaiya")
  }

  

 

  return (
    
       <div className = "flex flex-col items-center justify-between transition duration-300 ease-in hover:scale-110 gap-3 p-4 mt-10 ml-5   shadow-lg box-shadow-[4px_4px_10px_rgba(59,130,246,0.4)]  h-[393px]">

           <h1 className = "text-gray-700 font-semibold text-lg text-left truncate w-40 mt-1 ">{product.name}</h1>

          {/* <p className = "w-40 text-gray-400 font-normal text-[10px] text-left " >{product.description.split(" ").slice(0 , 10).join(" ") + "..."}</p>    */}

          <div className>
             <NavLink to = {`/post/${product.id}`}><img src={product.image} alt="Product" className="object-contain" /></NavLink>
          </div>

          <div className = "flex gap-12">
            <p className = "text-green-600 font-semibold">${product.new_price}</p>
            <p className = "text-red-600 font-semibold line-through">${product.old_price}</p>
            
            {/* {
              cart.some((p) => p.id === product.id) ? 
              (<button onClick = {removeFromCart} className = "text-gray-700 border-2 border-gray-700 rounded-full text-[12px] font-semibold p-1 px-3 uppercase hover:bg-gray-700  hover:text-white transition duration 300 ease-in ">Remove Item</button>) : 

              (<button onClick = {addToCart}  className = "text-gray-700 border-2 border-gray-700 rounded-full text-[12px] font-semibold p-1 px-3 uppercase hover:bg-gray-700  hover:text-white transition duration 300 ease-in ">Add to Cart</button>) 
            } */}
          </div>
       </div>
    
  )
}

export default Product
