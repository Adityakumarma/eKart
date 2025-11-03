import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import { FaStar } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { addtoWishlist } from '../Redux/WishlistSlice';
import Swal from 'sweetalert2'
import { addToCart } from '../Redux/CartSlice';

function Viewmore() {
  const [product, setproduct] = useState({})

  const dispatch = useDispatch()
  const userWishlist = useSelector(state=>state.wishlistReducer)

  const { id } = useParams()
  // console.log(id);
  // console.log(product);

  const handleAddtoWishlist = ()=>{
    const existingProduct = userWishlist?.find(item=>item.id == product.id)
    if(existingProduct){
      Swal.fire({
  icon: "warning",
  title: "Product Already Added to Wishlist",
  text: "Try Adding another!"
});

    }else{
      dispatch(addtoWishlist(product))
    }

  }

  useEffect(() => {
    const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))
    setproduct(allProducts.find(item => item.id == id))
  }, [])


  return (
    <>
      <Header />
      <div>
        <div className=' grid grid-cols-2 gap-4'>
          <div>
            <img className=' ms-40' width={'370px'} src={product?.thumbnail} alt="" />
            <div className=' flex  justify-evenly mt-3'>
              <Link to={"/wishlist"} onClick={handleAddtoWishlist} className=' bg-blue-700 p-1 rounded text-white mt-3 inline-block'> ADD TO WISHLIST</Link>
              <Link to={"/cart"} onClick={()=>dispatch(addToCart(product))} className=' bg-green-700 p-1 rounded text-white mt-3 inline-block'> ADD TO CART</Link>
            </div>
          </div>
          <div className=' mt-5'>
            <h1 className=' text-3xl font-bold'>{product?.title}</h1>
            <p className=' text-xl font-bold text-red-500 mt-1'> ₹ {product?.price}</p>
            <p className=' mt-2'><strong>Brand :</strong> {product?.brand}</p>
            <p><strong>Category :</strong> {product?.category}</p>
            <p><strong>Description : </strong>{product?.description}</p>
            <p className=' mt-3 text-xl font-bold'>Client Reviews :</p>
            {
              product?.reviews?.length > 0 &&
              product?.reviews?.map((item, index) => (
                <div key={index} className=' shadow mt-4'>
                  <strong>{item?.reviewerName} :</strong> {item?.comment} <br />
                  <div className=' flex'>Rating : {item?.rating} <FaStar className=' text-yellow-500 mt-1 ms-1' /></div>
                </div>

              ))
            }


          </div>
        </div>
      </div>
    </>
  )
}

export default Viewmore