import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Login = () => {
    let navigate=useNavigate()
    let [FormData ,setFormData]=useState({
        email:"",
        password:""

    })

    let [prevData,setprevData]=useState([])

    useEffect(()=>{
        async function getData() {
        let {data}=await axios.get("http://localhost:3030/users")
        // console.log(data)
        setprevData(data)
        
    }
    getData()
    },[])

    async function handleSubmit(e){
        e.preventDefault()
        // console.log(FormData)
        // console.log(prevData)

        let authUser=prevData.find((user)=>{
            return user.email===FormData.email & user.password===FormData.password
        })
        if(authUser){
            alert("login Succesfull")
            localStorage.setItem("userId",authUser.id)
            navigate("/")
            
            
        }else{
            alert("unSuccesfull")
        }
    }


  return (
    <div>
      :Logon
      <form >
        <input type="text" name="email" id="" placeholder='Enter Your Email' onChange={(e)=>setFormData({...FormData,email:e.target.value})} /> <br />
        <input type="text" name="password" id="" placeholder='Enter Your Password' onChange={(e)=>setFormData({...FormData,password:e.target.value})} /> <br />
        <button onClick={handleSubmit}>Login</button>
        <button>
            <NavLink to={"/forgetpassword"}>Forget Password</NavLink>
        </button>
        
      </form>
    </div>
  )
}

export default Login
