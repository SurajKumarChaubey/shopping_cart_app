import React, { useEffect, useState } from 'react'
import Product from '../components/Product';
import Banner from '../components/Banner'
import Spinner from '../components/Spinner'
import image1 from '../assets/image1.png'
import Footer from '../components/Footer';
import all_product from '../assets/all_product'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Photo from '../components/Photo';




const Home = () => {

  const API_URL = "https://fakestoreapi.com/products"

  const [loading, setLoading] = useState(false);

  let array = [];
  for (let i = 0; i < 8; i++) {
    let random = Math.floor(Math.random() * all_product.length);
    array.push(all_product[random]);
  }

  let array2 = [] ;
  while(array2.length < 15){
     let random = Math.floor(Math.random() * all_product.length);
     if(!array2.includes(all_product[random])){
        array2.push(all_product[random])
     }
  }
 


  console.log("Array is : ", array)
  const [showMoreCards, setShowMoreCards] = useState(false);

  function clickHandler() {
    setShowMoreCards(!showMoreCards);
  }

  // async function fetchData() {
  //    setLoading(true);
  //    try{
  //         const res = await fetch(API_URL);
  //         const data = await res.json();

  //         console.log(data);
  //         setData(data);
  //         setLoading(false);
  //    }

  //    catch(err){
  //         console.log(err);
  //         console.log("Data fetch nahi ho raha hai")
  //    } 
  // }

  // useEffect(() => {
  //     fetchData();
  // } , [])



  return (


    <div>

      {/* banner image */}

      <Banner>

      </Banner>

      <Photo>

      </Photo>

      <div className="text-center text-3xl font-bold p-7">

        <p>Trending Items</p>

      </div>


      <div className="grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-11/12 p-2 mx-auto space-y-10 space-x-5 ">
        {
          showMoreCards ?
            (

              array2.map((product) => {
                return (
                  <Product product={product} key={product.id}></Product>
                )
              })

            ) :
            (
              array.map((product) => {
                return (
                  <Product product={product} key={product.id}></Product>
                )
              })
            )
        }
      </div>


      <div className="w-11/12 mx-auto text-center my-6">
        {
          showMoreCards ?
            <button
              onClick={clickHandler}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full shadow-md hover:from-purple-600 hover:to-blue-600 transition duration-300 ease-in-out"
            >
              Explore Less
            </button> :
            <button
              onClick={clickHandler}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full shadow-md hover:from-purple-600 hover:to-blue-600 transition duration-300 ease-in-out"
            >
              Explore More
            </button>

        }
      </div>

      {/* <HomeProduct>

      </HomeProduct> */}















      {/* //  max-w-[1152px] mx-auto flex flex-wrap justify-center items-center gap-5 py-10 px-5 border border-amber-400 */}
      {/* <div className = "grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl p-2 mx-auto space-y-10 space-x-5 ">  
        
        {

          loading ?
          (<Spinner></Spinner>) : 
          (data.map((product , index) => {
             return  <Product product = {product} key = {index}></Product>
          }))

       }
    </div> */}



      <Footer></Footer>
    </div>
  )
}

export default Home
