import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './cart.css'
const Cart = () => {
  let [productdata,setproductData]=useState([])

  let [itemCount,setCount]=useState(0)

  useEffect(()=>{
    async function getData() {
      let userdata=localStorage.getItem("userId")

      let {data}=await axios.get(`http://localhost:3030/users/${userdata}`)
      // console.log(data)
      setproductData(data)
      
    }
    getData()

  },[])

  async function handleRemove(product){
    let userData=localStorage.getItem("userId")

    let updatedCart=productdata.cart.filter((item)=>item.id!== product.id)
    // console.log(updatedCart)
    setproductData({...FormData,cart:updatedCart})
    // console.log(productdata)

    await axios.patch(`http://localhost:3030/users/${userData}`,{cart:updatedCart})

 }
 async function increase(product){
  let userData=localStorage.getItem('userId')
  // console.log(product)
  let updatedCart=productdata.cart.map((item)=>{
    if(item.id===product.id){
      
      return {...item,quantity : item.quantity += 1}
      
      
    }else{
    return item
    }
    
  })
  setproductData({...productdata,cart:updatedCart})

  let res=await axios.patch(`http://localhost:3030/users/${userData}`,{cart:updatedCart})
   console.log(updatedCart)
  }

  async function decrease(product){
    let userData=localStorage.getItem('userId')
    let disCardCart=productdata.cart.map((item)=>{
      if(item.id===product.id){
        
          
        return {...item,quantity:item.quantity - 1}
        }

      
      else{
        return item
      }
    }).filter((item)=> item.quantity > 0)

    setproductData({...productdata,cart:disCardCart})



    let res=await axios.patch(`http://localhost:3030/users/${userData}`,{cart:disCardCart})
   


  }




  return (
    <div className='container'>
      {productdata?.cart?.map((data)=>{
        let {id,title,description,category,price,quantity}=data
        let {image}=category
        // console.log(id,price,description,image,title)

        return(
          <div className='item' key={id}>
            <h5>{id}</h5>
            <h1>{title}</h1>
            <img src={image} alt="" />
            <h3>{price}</h3>

            <p>{description.slice(0,50)}..</p>
            <div className='row'>
              
            <button onClick={()=>{decrease(data)}} className='push'>-</button>
            <h3>{quantity}</h3>
            <button onClick={()=>{increase(data)}} className='push'>+</button>
            </div>
            <button onClick={()=>{handleRemove(data)}}>Remove Item</button>
          </div>
        )
      })

      }
      
    </div>
  )
}

export default Cart
