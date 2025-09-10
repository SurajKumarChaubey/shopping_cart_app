import React, { useState } from 'react'
import all_product from '../assets/all_product'
import banner_mens from '../assets/banner_mens.png'
import Product from '../components/Product'
import Footer from '../components/Footer'



const Men = () => {

  const array = all_product.filter((element) => element.category === "men")

  function clickHandler() {
    setSelectedPost(true);
  }
  return (
    <div className='mx-auto w-11/12'>

      <div>
        <img src={banner_mens} alt="" />
      </div>


      <div className ="grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-11/12 p-2 mx-auto space-y-10 space-x-5 ">
        {
          array.map((product) => {
            return <Product key={product.id} product={product}></Product>
          })
        }
      </div>

      <Footer></Footer>

    </div>
  )
}

export default Men
