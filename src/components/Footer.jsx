import React from 'react'
import { CiLocationOn } from "react-icons/ci";
import { IoCallOutline } from "react-icons/io5";
import { MdAttachEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";


const Footer = () => {
    return (
        <div className="flex flex-col border-2 border-yellow-400 ">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 py-6 bg-gray-100 text-gray-800 place-items-center">
                {/* LET US HELP YOU */}
                <div>
                    <p className="text-lg text-[#770015] font-semibold py-3">LET US HELP YOU</p>
                    <div className="text-sm font-medium space-y-2">
                        <p>Order Tracking</p>
                        <p>Order Tracking</p>
                        <p>Order Tracking</p>
                        <p>Order Tracking</p>
                        <p>Order Tracking</p>
                    </div>
                </div>

                {/* ONLINE SHOPPING */}
                <div>
                    <p className="text-lg text-[#770015] font-semibold py-3">ONLINE SHOPPING</p>
                    <div className="text-sm font-medium space-y-2">
                        <p>Men's T-Shirt</p>
                        <p>Womens-wear</p>
                        <p>Winter Collection</p>
                        <p>Hodded T-shirt</p>
                        <p>Streetwear Collection</p>
                    </div>
                </div>

                {/* CUSTOMER SERVICE */}
                <div>
                    <p className="text-lg text-[#770015] font-semibold py-3">CUSTOMER SERVICE</p>
                    <div className="text-sm font-medium space-y-2">
                        <p>About Us</p>
                        <p>Terms & Conditions</p>
                        <p>Shipping & Return Policy</p>
                        <p>Cancellation & Refund Policy</p>
                        <p>Contact Us</p>
                    </div>
                </div>

                {/* STORE INFORMATION */}
                <div>
                    <p className="text-lg text-[#770015] font-semibold py-3">STORE INFORMATION</p>
                    <div className="text-sm font-medium space-y-4">
                        <div className="flex items-center gap-3">
                            <CiLocationOn className="text-xl" />
                            <p>Uttam Nagar, New Delhi</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <IoCallOutline className="text-xl" />
                            <p>Call Us: 1234567890</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <MdAttachEmail className="text-xl" />
                            <p>Email Us: info@gmail.com</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <FaLinkedin className="text-xl" />
                            <p>LinkedIn: Suraj123</p>
                        </div>
                    </div>
                </div>
            </div>


            <div className="flex justify-center items-center py-4  gap-5 text-[35px]">
                <FaFacebookSquare />
                <FaSquareXTwitter />
                <FaInstagramSquare />
                <FaLinkedin />
                <FaPinterest />
            </div>

            <div className="text-center bg-black py-3 text-[#E0DFDE] border-2">
                <p className="text-[14px]">©2022-23 Powered By dummy team</p>
            </div>
        </div>
    )
}

export default Footer
