import React from 'react'
import banner1 from '../assets/image1.png'
import banner_kids from '../assets/banner_kids.png'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import banner2 from '../assets/banner2.png'
import banner3 from '../assets/banner3.png'
import banner4 from  '../assets/banner4.jpg'
import banner5 from '../assets/banner5.jpg'
import banner6 from '../assets/banner6.jpg'
import banner7 from '../assets/banner7.jpg'
import banner8 from '../assets/banner8.jpg'
import banner9 from '../assets/banner9.jpg'
import banner10 from '../assets/banner10.jpg'
import banner11 from '../assets/banner11.jpg'
import banner12 from '../assets/banner12.jpg'
import { FaArrowLeftLong ,FaArrowRightLong } from "react-icons/fa6";

const Banner = () => {

    // 👇 Ye dono component bana lo file ke andar ya bahar

const NextArrow = ({ onClick }) => {
  return (
    <div
      onClick={onClick}
      className="absolute right-2 md:right-5 top-1/2 transform -translate-y-1/2 z-10 bg-white text-black p-3 md:p-4 rounded-full cursor-pointer shadow-lg"
    >
      <FaArrowRightLong className = "text-2xl" />
    </div>
  );
};

const PrevArrow = ({ onClick }) => {
  return (
    <div
      onClick={onClick}
      className="absolute left-2 md:left-5 top-1/2 transform -translate-y-1/2 z-10 bg-white text-black p-3 md:p-4 rounded-full cursor-pointer shadow-lg"
    >
       <FaArrowLeftLong className = "text-2xl" />
    </div>
  );
};


    var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
     autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "linear",
    nextArrow: <NextArrow />,   //Custom arrow
    prevArrow: <PrevArrow />   
  };




  return (
    <div>
        <Slider {...settings}>
            {
                [banner5 , banner2 , banner3 , banner1 , banner6 , banner7 , banner8 , banner9 , banner10 ].map((image , index) => {
                    return <div className = "h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px]">
                        <img src = {image} alt="" className = "object-cover md:object-contain" />
                    </div>
                })
            }
        </Slider>
    </div>
  )
}

export default Banner
