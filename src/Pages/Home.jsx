import React, { useEffect, useState } from 'react'
import {Link} from 'react-router-dom'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { fetchproducts } from '../redux/slices/productSlice'

const Home = () => {
  const dispatch=useDispatch()
  const {allproducts,loading,errorMsg}=useSelector(state=>state.productreducer)
  console.log(allproducts,loading,errorMsg);
  // pagination
  const [currentPage,setCurrentPage]=useState(1)
  const productsPerPage = 8
  const totalPages = Math.ceil(allproducts?.length / productsPerPage)
  const currentPageLastIndex = currentPage * productsPerPage
  const currentPageFirstIndex = currentPageLastIndex-productsPerPage
  const visibleproducts=allproducts?.slice(currentPageFirstIndex,currentPageLastIndex)

  const navigateNext=()=>{
    if(currentPage!=totalPages){
      setCurrentPage(currentPage+1)
    }
  }
  
    const navigateBack=()=>{
    if(currentPage!=1){
      setCurrentPage(currentPage-1)
    }
  }
  useEffect(()=>{
    dispatch(fetchproducts())
  },[])
  return (
    <>
    <Header insideHome={true}></Header>
     <div style={{paddingTop:'100px'}} className='container px-4 mx-auto'>
      {
        loading ?
        <div width={'70px'} height={'70px'} className='flex justify-center items-center my-5 text-lg'>
          <img  src="https://mir-s3-cdn-cf.behance.net/project_modules/max_632/cd514331234507.564a1d2324e4e.gif" alt="no image" />
          Loading..........

        </div>
        :
        <>
        <div className='grid grid-cols-4 gap-4'>
            { allproducts?.length>0 ? 
            visibleproducts?.map(product=>(
              <div key={product?.id} className='rounded border p-2 shadow'>
              <img width={'100%'} height={'200px'} src={product?.thumbnail} alt="" />
              <div className='text-center'>
                <h3 className='text-xl font-bold'>{product?.title}</h3>
                <Link to={`./${product?.id}/view`} className='bg-violet-600 rounded p-1 mt-3 text-white inline-block'>
                {" "}
                View More...</Link>
              </div>
                            
            </div>
            ))
            
            :
            <div className='flex justify-center items-center font-bold text-red-600 my-5 text-lg'>
              products not found
            </div>
            }
        </div>
        <div className='mx-5 text-2xl text-center font-bold mt-20'>
          <span onClick={navigateBack} className='cursor-pointer'><i className='fa-solid fa-backward me-5'></i></span>
          <span>{currentPage} of {totalPages}</span>
          <span onClick={navigateNext} className='cursor-pointer'><i className='fa-solid fa-forward ms-5'></i></span>
        </div>
        </>
      }
        
    </div></>
   
  )
}

export default Home