import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './allproduct.css'

const AllProduct = () => {
  let [productData,setproductData]=useState([])

  useEffect(()=>{
    async function getData(){
    let {data}=await axios.get("https://api.escuelajs.co/api/v1/products")
    // let {data}=await axios.get("http://localhost:5555")
    // console.log(data)
    setproductData(data)
  }
  getData()
  },[])

  async function handleCart(res) {
    console.log(res)
    let userData=localStorage.getItem("userId")
    
    let {data}=await axios.get(`http://localhost:3030/users/${userData}`)
    console.log(data)
    let updatedCart=data.cart?[...data.cart]:[]
    let extCart=updatedCart.find((ele)=>ele.id===res.id)
    if(extCart){
      extCart.quantity +=1
    }else{
      updatedCart.push({...res,quantity : 1})
    }
    axios.patch(`http://localhost:3030/users/${userData}`,{cart : updatedCart})


    
  }
  return (
    <div className='container'>
      
      { productData.map((data)=>{
        let {id,price,description,title,category}=data
        let {image}=category
        // console.log(id,price,title,description,image)
        return (
          <div className='item' key={id}>
            <h5>{id}</h5>
            <h1 >{title}</h1>
            <img src={image} alt="" />
            <h3 style={{color:'green'}}>${price}</h3>
            <p>{description.slice(0,20)}...</p>
            <button onClick={()=>handleCart(data)} >Add To Cart</button>
          </div>
        )
      }) }
      
    </div>
  )
}

export default AllProduct
