import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from "react-router-dom";
import { searchProduct } from '../redux/slices/productSlice';

const Header = ({insideHome}) => {
  const dispatch=useDispatch()
  const userwishlist=useSelector(state=>state.wishlistReducer)
  const usercart=useSelector(state=>state.cartReducer)
  return (
    <div className="w-full bg-pink-500 p-5 flex justify-between items-center padding text-white">
      {/* Left side */}
      <Link to={'/'}>  <div className="text-lg font-semibold text-white">Daily Cart</div></Link>
    

      {/* Right side */}
      <div className="flex items-center gap-5">
        { insideHome && <input onChange={e=>dispatch(searchProduct(e.target.value.toLowerCase()))}
          className="border border-indigo-600 bg-white rounded px-2 py-1 text-black"
          type="text"
          placeholder="search"
        />}
        <div><Link to={'/wishlist'}><i class="fa-solid fa-heart"></i> Wishlist <span className='bg-black text-white rounded p-1'>{userwishlist?.length}</span></Link></div>

         <div><Link to={'/cart'}><i class="fa-solid fa-cart-plus"></i> cart <span className='bg-black text-white rounded p-1'>{usercart?.length}</span></Link></div>
      </div>
    </div>
  )
}

export default Header
