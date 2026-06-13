import axios from 'axios'
import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const SignUp = () => {

    let navigate=useNavigate()

    let [FormData , setFormData]=useState({
        username:"",
        email:"",
        password:""
    })

    // function handleChange(e){

    // }

    async function handleSubmit(e){
        e.preventDefault()
        console.log(FormData)
        let res =await axios.post("http://localhost:3030/users",FormData)
        if(res){
            alert("data is sent")
            navigate('/')

        }
        

    }


    



  return (
    <div>
      sigup
       <form action="">                                            
        <input type="text" placeholder='Enter You Name' name="username" id=""  onChange={(e)=>setFormData({...FormData,username:e.target.value})} /> <br />
        <input type="email" placeholder='Enter You Email' name="email" id="" value={FormData.email} onChange={(e)=>setFormData({...FormData,email:e.target.value})} /> <br />
        <input type="password" placeholder='Enter You Password' name="password" value={FormData.password} id="" onChange={(e)=>setFormData({...FormData,password:e.target.value})} /> <br />
        <button onClick={handleSubmit}>Submit</button>
        <button>
          <NavLink to={"/forgetpassword"}>Froget Password</NavLink>
        </button>
      </form>
    </div>
  )
}

export default SignUp
