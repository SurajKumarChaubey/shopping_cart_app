import React from 'react'
import { useNavigate } from 'react-router'



const EmptyCart = () => {

  const navigate = useNavigate();

  const changeHandler = () => {
    navigate('/');
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <p className="font-semibold text-2xl text-gray-700 mb-6">
        Your Cart is Empty 
      </p>
      <button
        onClick={changeHandler}
        className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 ease-in-out"
      >
        Shop Now
      </button>
    </div>
  )
}

export default EmptyCart
