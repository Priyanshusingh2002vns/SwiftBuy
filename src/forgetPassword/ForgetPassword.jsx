import axios from 'axios'
import React, { use, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ForgetPassword = () => {
    let navigate=useNavigate()
    
    let [formData,setFormData]=useState({
        email:""
    })
    let [userData,setUserData]=useState([])

    let [foundUser,setFoundUser]=useState(null)
    
    let [userpassword,setUserPassword]=useState({
        password:""
    })
       
    

    useEffect(()=>{
        async function getData() {
            let {data}=await axios.get("http://localhost:3030/users")
            // console.log(data)
            setUserData(data)
           
            
        }
        getData()
    },[])

    function handleCheck(e){
        e.preventDefault()
        // console.log(formData)
        // console.log(userData)
        let res=userData.find((ele)=>ele.email===formData.email)
        if(res){
            setFoundUser(res)
            console.log(foundUser)
        }else{
            console.log("not found")
        }
    }

    async function resetPassword(e){
        e.preventDefault()
        console.log(formData)
        console.log(userpassword)
        console.log(foundUser)
        await axios.patch(`http://localhost:3030/users/${foundUser.id}`,{password:userpassword})
        setFoundUser(null)
        navigate('/')
        

        



    }
  return (
    <div>
      renew password
      {!foundUser &&  (
        <form onSubmit={handleCheck}>
        <input type="email" name="email" placeholder='Enter your Email' id="" onChange={(e)=>setFormData({...formData,email:e.target.value})}  />
        <button type='submit'>Check</button>        
      </form>
      )}

      {foundUser && (
        <form onSubmit={resetPassword} >
        <input type="password" name="password" placeholder='Enter your Password' id="" onChange={(e)=>setUserPassword(e.target.value)}  />
        <button type='submit'>Check</button>        
      </form>
      )}
    </div>
  )
}

export default ForgetPassword
