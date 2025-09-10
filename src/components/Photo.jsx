import React from 'react'
import image52 from '../assets/image52.png'
import image53 from '../assets/image53.png'
import image54 from '../assets/image54.png'
import image55 from '../assets/image55.png'
import image56 from '../assets/image56.png'


const Photo = () => {
    return (
        <div className = "my-5">
            <div className = " w-3/4 m-auto grid grid-col-1 lg:grid-cols-2 md:grid-cols-2 gap-5">

                {
                    [image52, image53].map((photo, index) => {
                        return <img src={photo} alt="" />
                    })

                }
            </div>
            <div className = "w-3/4 m-auto grid grid-cols-2 lg:grid-cols-3 md:grid-cols-3 gap-3">
                {
                    [image54, image55, image56].map((photo, index) => {
                        return <img src={photo} alt="" className = "w-[280px]  lg:w-[360px] h-full object-cover " />
                    })

                }
            </div>

            {/* <img
  src="https://firebasestorage.googleapis.com/v0/b/fir-auth-1c3bc.appspot.com/o/1692255251854-xbox.jpg?alt=media"
  alt="Xbox Controller"
  className="w-full h-auto object-cover" */}
{/* /> */}

        </div>
    )
}

export default Photo
