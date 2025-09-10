// import React from 'react'
// import { useSelector } from 'react-redux'
// import CartItem from '../components/CartItem'
// import EmptyCart from '../components/EmptyCart'

// const Cart = () => {
//   const cart = useSelector((state) => state.cart)
//   return (
//     <div>
//        {
        
//           cart.length  === 0 ? 
//           (<EmptyCart></EmptyCart>) :
//           (
//             cart.map((item , index) => {
//               return  <CartItem key = {index} item = {item}></CartItem>
//             })
//           )
//        }
//     </div>
//   )
// }

// export default Cart


import React from 'react';
import { useSelector } from 'react-redux';
import CartItem from '../components/CartItem';
import EmptyCart from '../components/EmptyCart';

const Cart = () => {
  const cart = useSelector((state) => state.cart);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-8 lg:px-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Shopping Cart</h2>
      
      {cart.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="space-y-6">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
