import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
import React from 'react'

//this is the logic for if some one doesnt login/signup and try to access different pages of our site than
const Protected = ({children}) => {
    const{loading,user}=useAuth()  
    if(loading){
        <main className="loading-screen">
            <div className="loader"></div>
            <h2>Starting the application...</h2>
            <p>This may take up to 30 seconds on the first visit.</p>
        </main>
    }
    if(!user){
        return <Navigate to={'/login'}/>
    }
  return children  
}

export default Protected
