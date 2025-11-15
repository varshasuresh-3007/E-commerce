import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist } from '../redux/slices/wishlistSlice'
import { addTocart } from '../redux/slices/cartSlice'

const View = () => {
  const dispatch=useDispatch()
  const userwishlist=useSelector(state=>state.wishlistReducer)
  const usercart=useSelector(state=>state.cartReducer)
 
  

  const [product,setProduct]=useState({})
  const {id}=useParams()
  console.log(product);

  const handleWishlist=()=>{
    const existingProduct=userwishlist?.find(item=>item?.id==id)
    if(existingProduct){
      alert("product already exist")
    }
    else{
      dispatch(addToWishlist(product))
      alert("item added to wishlist")
    }
  }

  const handleCart=()=>{
    dispatch(addTocart(product))
    const existingProduct=usercart.find(item=>item?.id==id)
      if (existingProduct) {
        alert("product quantity incremented")
        
      }
      else{
        alert("product addedd to your cart")

      }
    }

  useEffect(()=>{
    if(sessionStorage.getItem("allproducts")){
      const allproducts=JSON.parse(sessionStorage.getItem("allproducts"))
      const product=allproducts.find(item=>item.id==id)
      setProduct(product)
      
    }
  },[])

  
  return (
    <>
    <Header></Header>
    <div className='flex flex-col mx-5'>
      <div className='grid grid-cols-2 item-center h-screen'>
        <div><img width={'350px'} src={product?.thumbnail} alt="" />
        <div className='flex gap-3 mt-3'>
          <button onClick={handleWishlist} className='bg-blue-600 rounded text-white p-2'>Add To Wishlist</button>
          <button onClick={handleCart} className='bg-green-600 rounded text-white p-2'>Add To Cart</button>
        </div>
        </div>
        <div className='text-center ms-3'>
          <h3 className='font-bold text-center'>PID: {product?.id}</h3>
          <h1 className='font-bold text-5xl'>{product?.title}</h1>
          <h4 className='font-bold text-red-600'>${product?.price}</h4>
          <h3>Brand: {product?.brand}</h3>
          <h3>Category: {product?.category}</h3>
          <p>
            <span className='font-bold'>Description:</span> {product?.description}
          </p>
          <h3 className='font-bold'>Client Reviews</h3>
          {
            product?.reviews?.length>0?
            product?.reviews?.map((item)=>(
              <div key={item.data} className='shadow border rounded p-2 mb-2'>
                <h5>
                  <span className='font-bold'>{item?.reviewerName}</span> : <span>{item?.comment}</span>
                </h5>
                <p>Rating: {item?.rating} <i className='fa-solid fa-star text-yellow-400'></i></p>
              </div>
            ))
            :
            <div className='font-bold text-red-600'>No reviews yet</div>
          }

        </div>
        
      </div>
      


    </div>
    </>
  )
}

export default View