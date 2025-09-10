// import React from 'react'
// import { MdDelete } from "react-icons/md";
// import { useDispatch } from 'react-redux';
// import {add , remove} from '../redux/slice/CartSlice'


// const CartItem = ({item}) => {

//   const dispatch = useDispatch();

//   const removeFromCart = () => {
//     dispatch(remove(item.id))
//     console.log("Data cart se nikal diya hai babu")
//   } 
//   return (
//     <div>
//         <div>
//           <img src = {item.image} alt="" height = "200" width = "250"/>
//           <div>
//              <p>{item.title}</p>

//              <p>{item.description}</p>

//              <div>
//                 <p>${item.price}</p>
//                 <MdDelete onClick={removeFromCart} />

//              </div>
//           </div>
//         </div>
//     </div>
//   )
// }

// export default CartItem




import React from 'react';
import { MdDelete } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { remove } from '../redux/slice/CartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    console.log("Data cart se nikal diya hai babu");
  }

  return (
    <div className="flex flex-col md:flex-row items-center md:items-start gap-4 border rounded-lg p-4 my-4 shadow-sm bg-white">
      <img
        src={item.image || '/placeholder.png'}
        alt={item.name}
        className="h-40 w-40 object-contain"
      />
      <div className="flex flex-col justify-between w-full">
        <div>
          <p className="text-lg font-semibold text-gray-800">{item.name}</p>
          {/* <p className="text-sm text-gray-600 mt-1 line-clamp-3">{item.description}</p> */}
        </div>
        <div className="flex items-center justify-between mt-4">
          <p className="text-green-600 text-xl font-bold">${item.new_price}</p>
          <MdDelete
            onClick={removeFromCart}
            className="text-red-600 hover:text-red-800 cursor-pointer text-2xl"
            title="Remove from Cart"
          />
        </div>
      </div>
    </div>
  );
};

export default CartItem;

