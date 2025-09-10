import React from 'react'
import all_product from '../assets/all_product'
import { useParams } from 'react-router-dom'
import star_icon from '../assets/star_icon.png'
import star_dull_icon from '../assets/star_dull_icon.png'
import { useSelector, useDispatch } from 'react-redux'
import { add, remove } from '../redux/slice/CartSlice'
import toast from 'react-hot-toast'
import Footer from './Footer'
import new_collections from '../assets/new_collections'
import Product from './Product'



const SingleItem = () => {

  const array = new_collections.slice(0 , 4);

  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const { id } = useParams();

  const isPresent = cart.find((element) => element.id == id)


  const addHandler = () => {
    dispatch(add(post));

    toast.success("Item added to cart!")
  }

  const removeHandler = () => {
    dispatch(remove(post.id));
    console.log("data nikal gaya hai")

    toast.error(' Item removed from cart')
  }

  const post = all_product.find((element) => element.id == id)
  console.log(post);

  return (
    <div className='mx-auto w-11/12'>
      <div className=" max-w-[1260px] flex flex-col lg:flex-row p-4 gap-4 ">
        {/* Thumbnail Column */}
        <div className="flex flex-row lg:flex-col gap-4 justify-center items-center  ">
          <img src={post.image} alt="" className="w-20 h-20 object-contain" />
          <img src={post.image} alt="" className="w-20 h-20 object-contain" />
          <img src={post.image} alt="" className="w-20 h-20 object-contain " />
          <img src={post.image} alt="" className="w-20 h-20 object-contain " />
        </div>

        {/* Main Image */}
        <div className="flex justify-center items-center flex-1">
          <img
            src={post.image}
            alt=""
            className="w-full max-w-[300px] object-contain aspect-[3/4] transition duration-300 hover:scale-110 hover:translate-4 ease-in "
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 p-4 space-y-4 bg-white rounded-xl shadow-md">
          {/* Product Name */}
          <div>
            <p className="text-2xl font-semibold text-gray-800">{post.name}</p>
          </div>

          {/* Star Rating */}
          <div className="flex gap-1.5 items-center">
            <img src={star_icon} alt="" className="w-5 h-5" />
            <img src={star_icon} alt="" className="w-5 h-5" />
            <img src={star_icon} alt="" className="w-5 h-5" />
            <img src={star_icon} alt="" className="w-5 h-5" />
            <img src={star_dull_icon} alt="" className="w-5 h-5" />
            <p className="text-sm text-gray-500 ml-1">({id})</p>
          </div>

          {/* Price Section */}
          <div className="flex gap-3 items-baseline">
            <p className="line-through text-gray-400">${post.old_price}</p>
            <p className="text-lg font-bold text-green-600">${post.new_price}</p>
          </div>

          {/* Description */}
          <div>
            <p className="text-sm text-gray-600">
              A lightweight, durable, and stylish solution for your daily commute. A lightweight, durable, and stylish solution for your daily commute.
            </p>
          </div>

          {/* Size Selector */}
          <div>
            <p className="font-medium text-gray-700 mb-1">Select Size</p>
            <div className="flex flex-wrap gap-2">
              {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                <button
                  key={size}
                  className="px-4 py-1.5 border border-gray-300 rounded-full hover:bg-black hover:text-white text-sm transition duration-200"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <div>
            {
              isPresent ?
                (<button onClick={removeHandler} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-base font-medium transition">
                  REMOVE ITEM
                </button>) :
                (<button onClick={addHandler} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-base font-medium transition">
                  ADD TO CART
                </button>)
            }
          </div>

          {/* Category & Tags */}
          <div className="text-sm text-gray-500 space-y-1">
            <p>
              <span className="font-medium text-gray-700">Category:</span> {post.category}, T-Shirt, Crop-top
            </p>
            <p>
              <span className="font-medium text-gray-700">Tags:</span> Modern, Latest
            </p>
          </div>
        </div>
      </div>

      <div>
        <div>
          Similiars Products
        </div>
        <div className ="grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-11/12 p-2 mx-auto space-y-10 space-x-5 "> 
            {
              array.map((product) => {
                return (
                  <Product product={product} key={product.id}></Product>
                )
              })
            }
        
        </div>
      </div>

      <Footer></Footer>
    </div>

  )
}

export default SingleItem
