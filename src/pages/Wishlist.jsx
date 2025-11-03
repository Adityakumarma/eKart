import React from 'react'
import Header from '../components/Header'
import { MdDelete } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { removewishlistItem } from '../Redux/WishlistSlice';
import { Link } from 'react-router-dom';
import { addToCart } from '../Redux/CartSlice';
import Swal from 'sweetalert2'

function Wishlist() {
    const userWishlist = useSelector(state=>state.wishlistReducer)
    const dispatch = useDispatch()
    const userCart = useSelector(state => state.CartReducer);
    
    const handleAddtoCart = (product)=>{
        dispatch(addToCart(product))
        dispatch(removewishlistItem(product?.id))
        const existingProduct = userCart?.find(item=> item?.id == product.id)
        if(existingProduct){
            Swal.fire({
  title: "Product Updated Successfully!",
  icon: "success"
});
        }

    }


    return (
        <>
            <Header />
            <div className='pt-10 mx-5'>
                <h1 className=' text-3xl font-bold text-center text-violet-800 mb-4'> My Wishlist</h1>

            {userWishlist?.length>0?
            <div className='grid grid-cols-4 gap-4'>
                {userWishlist?.map((product)=>(
                    <div className=' rounded p-2 shadow'>
                    <img height={"200px"}  src={product.thumbnail} alt="" />
                    <div className=' text-center'>
                        <h3 className=' mt-2'>{product.title}</h3>
                        <div className=' flex justify-evenly text-2xl my-2'>
                            <button onClick={()=>dispatch(removewishlistItem(product?.id))}><MdDelete className=' text-red-500 ' /></button>
                            <Link to={"/cart"}><button><FaShoppingCart onClick={()=>handleAddtoCart(product)} className=' text-green-500' /></button></Link>
                        </div>
                          </div>
                    </div>

                ))}
                 </div>
                :
                <p className=' text-center text-4xl text-red-500 pt-20 pb-23 font-bold'>Your Wishlist is Empty</p>
                
                }

                



                      
               
            </div>
        </>
    )
}

export default Wishlist