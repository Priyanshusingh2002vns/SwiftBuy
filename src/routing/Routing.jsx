import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from '../layout/Layout'
import Home from '../home/Home'
import SignUp from '../signUp/SignUp'
import Login from '../Login/Login'
import AllProduct from '../allprofuct/AllProduct'
import Cart from '../cart/Cart'
import EditProfile from '../editProfile/EditProfile'
import ForgetPassword from '../forgetPassword/ForgetPassword'

const Routing = createBrowserRouter([
    {
    path:"/",
    element:<Layout/>,
    children:[
    {
        path:"/",
        element:<Home/>
    },
    {
        path:"/signup",
        element:<SignUp/>
    },
    {
        path:"/login",
        element:<Login/>
    },
    {
        path:"/allproduct",
        element:<AllProduct/>
    },
    {
        path:"/cart",
        element:<Cart/>
    },
    {
        path:"/editprofile",
        element:<EditProfile/>
    },
    {
        path:"/forgetpassword",
        element:<ForgetPassword/>
    },
    
]

}])

export default Routing
