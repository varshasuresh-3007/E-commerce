import { Route,Routes } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Cart from './Pages/Cart'
import Home from './Pages/Home'
import View from './Pages/View'
import Wishlist from './Pages/Wishlist'
import Pnf from './Pages/Pnf'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/cart' element={<Cart/>}></Route>
      <Route path='/wishlist' element={<Wishlist/>}></Route>
      <Route path='/:id/view' element={<View/>}></Route>
      <Route path='/*' element={<Pnf/>}></Route>
    </Routes>
    
 
    <Footer></Footer>
    </>
  )
}

export default App
