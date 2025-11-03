import React from 'react'
import { Link } from 'react-router-dom'
import { FaShopify } from "react-icons/fa";
import { FaLongArrowAltRight } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { TiSocialFacebook } from "react-icons/ti";
import { TiSocialLinkedin } from "react-icons/ti";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <>
      <div className=' bg-violet-800 text-white mt-15'>
        <div className="grid grid-cols-4 gap-4">
          <div className=" p-3">
            <div className=' flex'>
              <FaShopify className=' ms-3 mt-2 ' />
              <Link to={"/"} className=' text-2xl ms-1'> E-Kart </Link>
            </div>
            <p className=' mt-2'>Designed and build by Adityakumar on behalf of the learning of Mearn Full stack development from Luminar Technolab, Kakkanad Kochi</p>
          </div>
          <div className=" ms-30 p-3">
            <h1 className=' text-2xl'>Links</h1>
            <div className='mt-2'>
              <Link to={"/"}>Home Page</Link> <br />
              <Link to={"/wishlist"}>Wishlist Page</Link> <br />
              <Link to={"/cart"}>Cart Page</Link>
            </div
           >
          </div>
          <div className=" ms-30 p-3">
            <h1 className=' text-2xl'>Guides</h1>
            <div className='mt-2'>
              <Link to={"/"}>React</Link> <br />
              <Link to={"/"}>Tailwind</Link> <br />
              <Link to={"/"}>React Router</Link>
            </div>
          </div>
          <div className=" ms-30 p-3">
            <h1 className=' text-2xl'>Contact Us</h1>
            <div className=' flex mt-2'>
              <input className=' mt-2' type="text" placeholder='Enter your Email here' />
              <FaLongArrowAltRight className=' mt-3' />
            </div>
            <div className=' flex gap-3 mt-3 '>
              <FaXTwitter />
              <TiSocialFacebook />
              <TiSocialLinkedin />
              <FaInstagram />
              <FaWhatsapp />
              <FaGithub />
            </div>
          </div>
        </div>
        <p className=' text-center mt-3 pb-3'>Copyright Owned By @Adityakumar, E-Kart</p>
      </div>
      

    </>
  )
}

export default Footer