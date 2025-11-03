import React from 'react'
import { Link } from 'react-router-dom'
import { FaShopify } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { searchProduct } from '../Redux/ProductSlice';

function Header({ insideHome }) {
    const userWishlist = useSelector(state => state.wishlistReducer)
    const count = userWishlist?.length
    const userCart = useSelector(state => state.CartReducer);
    const dispatch = useDispatch()
    return (
        <>
            <nav className=' flex justify-between p-5 text-xl bg-violet-800 text-white font-bold  w-full'>
                <div className=' flex'>
                    <FaShopify className=' ms-3 mt-5 ' />
                    <Link to={"/"} className=' text-2xl ms-1 pt-3'> E-Kart </Link>
                </div>
                <ul className=' flex'>
                    {insideHome && <li onChange={(e)=>dispatch (searchProduct(e.target.value))} className=' mx-4 ' > <input  type="text" className=' p-3 rounded-1 border-2' placeholder='Search product here' />   </li> } 
                               <div className=' mx-5 rounded-1 border-2 p-3 flex'>
                        <FaHeart className=' text-red-500 mt-1 me-2 ' />
                        <li > <Link to={"/wishlist"}>  Wishlist <span className=' p-1 border-2 rounded-full ms-1'>{count}</span></Link> </li>
                    </div>
                    <div className=' mx-5 rounded-1 border-2 p-3 flex'>
                        <FaShoppingCart className=' text-green-500 mt-1 me-2' />
                        <li> <Link to={"/cart"}>  Cart <span className=' p-1 border-2 rounded-full ms-1'>{userCart?.length}</span></Link> </li>
                    </div>
                </ul>
            </nav>
        </>
    )
}

export default Header