import axios from 'axios'
import React, { Fragment, useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  
  let navigate = useNavigate()
  let user_id=localStorage.getItem("userId")
  // console.log(user_id)
  function handleLogout(){
    localStorage.removeItem('userId')
    navigate('/')
    alert('User Is Logout')

  }

  // useEffect(()=>{
  //   async function count(){

  //     let {data}=await axios.get(`http://localhost:3030/users/${user_id}`)
  //     setCount(data.cart.length)
  //     console.log(itemCount)

  //   }
  //   count()
  // },[])
  return (

    <nav>
      <ul>
        <li>
          <NavLink to={"/"}>Home</NavLink>
        </li>

        {user_id? (
         
         <Fragment>
           
           <li>
            <NavLink to={"/cart"}>Cart</NavLink>
          </li>
          <li>
            <NavLink to={"/allproduct"}>All_Product</NavLink>
          </li>
          <li>
            <NavLink to={"/editprofile"}>Edit Profile</NavLink>
          </li>
          <li>
            <button onClick={handleLogout}>Logout</button>
          </li>
         </Fragment>
        )
        
        :(
          <Fragment>
            <li>
              <NavLink to={"/login"}>Login</NavLink>

            </li>
            <li>
              <NavLink to={"/signup"}>SignUp</NavLink>
            </li>
          </Fragment>
        )}

      </ul>

      
    </nav>
    
  )
}

export default Navbar
