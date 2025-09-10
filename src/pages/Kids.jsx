import React from 'react'
import all_product from '../assets/all_product'
import Product from '../components/Product'
import banner_kids from '../assets/banner_kids.png'
import Footer from '../components/Footer'

const Kids = () => {
  const array = all_product.filter((element) => element.category === "kid")
  return (
    <div className = "mx-auto w-11/12">

      <div>
        <img src= {banner_kids} alt="" />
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

export default Kids
