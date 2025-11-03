import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllProducts } from '../Redux/ProductSlice'
import { FaFastForward } from "react-icons/fa";
import { FaFastBackward } from "react-icons/fa";


function Home() {

    const dispatch = useDispatch()

    const { allProducts, error, loading } = useSelector((state) => state.productReducer)
    // console.log(allProducts,error,loading);

    const productsPerPage = 8
    const totalPages = Math.ceil(allProducts.length / productsPerPage)
    const [currentPage, setCurrentPage] = useState(1)
    const currentPageLastIndex = currentPage * productsPerPage
    const currentPageFirstIndex = currentPageLastIndex - productsPerPage

    const visibleProducts = allProducts?.slice(currentPageFirstIndex, currentPageLastIndex)

    const navigatePrevPage =()=>{
        if(currentPage!=1){
            setCurrentPage(currentPage-1)
        }else{
            alert("Page Not Found")
        }
    }
 
     const navigateNextPage =()=>{
        if(currentPage!=totalPages){
            setCurrentPage(currentPage+1)
        }else{
            alert("Page Not Found")
        }
    }

    useEffect(() => {
        dispatch(fetchAllProducts())
    }, [])
    return (
        <>
            <Header insideHome={true} />
            <h1 className=' font-bold mt-5 text-4xl text-center text-violet-800'>Our Products</h1>
            <div className='pt-10'>

                {
                    loading ?
                        <p>Loading.....</p>
                        :

                        <div className='grid grid-cols-4 gap-4 '>
                            {allProducts?.length > 0 ?
                                visibleProducts?.map((product) => (
                                    <div key={product?.id} className=' rounded p-2 shadow'>
                                        <img height={"200px"} src={product.thumbnail} alt="" />
                                        <div className=' text-center'>
                                            <h3 className=' mt-2'>{product.title}</h3>
                                            <Link to={`/${product?.id}/view`} className=' bg-violet-700 p-1 rounded text-white mt-3 inline-block'> View More </Link>

                                        </div>
                                    </div>

                                ))
                                :
                                "Product Not Found"

                            }
                            

                        </div>
                }
                <div className=' text-center mt-10 text-2xl' >
                    <button onClick={navigatePrevPage} className=' cursor-pointer'><FaFastBackward /></button>
                    <span className='ms-3 me-3'>{currentPage} of {totalPages}</span>
                    <button onClick={navigateNextPage} className=' cursor-pointer'><FaFastForward /></button>
                </div>


            </div>
        </>
    )
}

export default Home