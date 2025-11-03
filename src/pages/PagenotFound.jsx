import React from 'react'
import { BiSolidError } from 'react-icons/bi'
import Header from '../components/Header'

function PagenotFound() {
  return (
    <>
    <Header/>
    <div className=' pt-12' style={{marginBottom:"8%"}}>
      <BiSolidError  style={{color:"yellow",width:"100px",height:"50px", marginTop:"100px",marginLeft:"46%"}} />
       <h1 className=' text-5xl text-center font-bold text-red-600  ' >404 ERROR!</h1> 
       <h5 className=' text-2xl text-center font-bold pb-5 text-gray-500' >PAGE NOT FOUND</h5>
    </div >
    </>
  )
}

export default PagenotFound