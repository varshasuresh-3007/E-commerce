import { createSlice } from "@reduxjs/toolkit"
const cartSlice=createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        addTocart:(state,actionFromcomponent)=>{
            const existingProduct=state.find(item=>item.id==actionFromcomponent.payload.id)
            if(existingProduct){
                existingProduct.quantity++
                existingProduct.totalPrice=existingProduct.price*existingProduct.quantity
                const remainingproducts=state.filter(item=>item.id!=existingProduct.id)
                state=[...remainingproducts,existingProduct]

            }
            else{
                state.push({...actionFromcomponent.payload,quantity:1, totalPrice:actionFromcomponent.payload.price})
            }
        },
       incrementQuantity:(state,actionFromCart)=>{
            const existingProduct=state.find(item=>item.id==actionFromCart.payload)
            existingProduct.quantity++
            existingProduct.totalPrice=existingProduct.price*existingProduct.quantity
            const remainingproducts=state.filter(item=>item.id!=existingProduct.id)
                state=[...remainingproducts,existingProduct]
        },
        removeCartItem:(state,actionFromCart)=>{
            return state.filter(item=>item.id!=actionFromCart.payload)
        },
         decrementQuantity:(state,actionFromCart)=>{
            const existingProduct=state.find(item=>item.id==actionFromCart.payload)
            existingProduct.quantity--
            existingProduct.totalPrice=existingProduct.price*existingProduct.quantity
            const remainingproducts=state.filter(item=>item.id!=existingProduct.id)
                state=[...remainingproducts,existingProduct]
        },
        emptyCart:(state)=>{
            return state=[]
        }
        
    },

})
// export const {addTocart,removeFromcart}=cartSlice.actions
export const {addTocart,incrementQuantity,removeCartItem,decrementQuantity,emptyCart}=cartSlice.actions
export default cartSlice.reducer