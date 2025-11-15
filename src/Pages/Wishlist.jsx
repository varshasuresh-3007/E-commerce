import React from 'react'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishlist } from '../redux/slices/wishlistSlice';
import { addTocart} from '../redux/slices/cartSlice';


const Wishlist = () => {
  const dispatch=useDispatch()
  const userwishlist=useSelector(state=>state.wishlistReducer)
  const usercart=useSelector(state=>state.cartReducer)

  const handleCart=(product)=>{
    dispatch(addTocart(product))
    const existingProduct=usercart?.find(item=>item?.id==product.id)
      if (existingProduct) {
        alert("product quantity incremented")
      }
      else{
        alert("product addedd to your cart")
      }
  }
  
  return (
    <div>
      <Header></Header>
    { userwishlist?.length>0 ?
      <>
    
     <div style={{paddingTop:'100px'}} className='container px-4 mx-auto'>
        <div className='grid grid-cols-4 gap-4'>
            { userwishlist?.map(product=>(
              <div key={product?.id} className='rounded border p-2 shadow'>
              <img width={'100%'} height={'200px'} src={product?.thumbnail} alt="" />
              <div className='text-center'>
                <h3 className='text-xl font-bold'>{product?.title}</h3>
                {/* <Link to={'./id/view'} className='bg-violet-600 rounded p-1 mt-3 text-white inline-block'>View More...</Link> */}
                <button onClick={()=>dispatch(removeFromWishlist(product?.id))}><i className="fa-solid fa-heart text-red-600"></i></button>
                <button onClick={()=>handleCart(product)}><i className="fa-solid fa-cart-shopping text-green-800"></i></button>
                
                

              </div>
                            
            </div>
            ))
              }
        </div>
    </div>
    </>
    :
   <div className='flex justify-center items-center h-screen'>
    <img className='w-100 h-1/2' src="https://media.tenor.com/oQS5OZ9xuGkAAAAM/box-2k.gif" alt="" />
    <h1 className='text-3xl text-red-600'>wishlist is empty!!!</h1>
    </div>
    }
    </div>
    
     
  )
}

export default Wishlist