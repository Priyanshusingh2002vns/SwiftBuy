import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const EditProfile = () => {
    let [userDetail,setUserDetail]=useState({
        username:"",
        password:"",
        email:""
    })
    let navigate=useNavigate()

    useEffect(()=>{
        async function getData(){
            let user_id=localStorage.getItem('userId')
            let {data}=await axios.get(`http://localhost:3030/users/${user_id}`)
            console.log(data)
            setUserDetail(data)
        }
        getData()

    },[])

    async function updateChange(e) {
        e.preventDefault()
        let user_id=localStorage.getItem('userId')
        let res=await axios.patch(`http://localhost:3030/users/${user_id}`,userDetail)
        if(res){
            alert("updated")
            navigate("/")
        }
        
        
    }

    

    
            
            
            


 


  return (
    <div>
        <form onSubmit={updateChange}>
            <label htmlFor="name">UserName : </label>
            <input type="text" name="username" id=""  value={userDetail.username} onChange={(e)=>setUserDetail({...userDetail,username:e.target.value})}/> <br />
            <label htmlFor="password">Password : </label>
            <input type="password" name="password" id="password"  value={userDetail.password} readOnly onChange={(e)=>setUserDetail({...userDetail,password:e.target.value})} /> <br />
            <label htmlFor="email">Email : </label>
            <input type="email" name="email" id="email"  value={userDetail.email} onChange={(e)=>setUserDetail({...userDetail,email:e.target.value})} /> <br />
            <button type='submit'>Update</button>
        </form>
       
      
    </div>
  )
}

export default EditProfile
