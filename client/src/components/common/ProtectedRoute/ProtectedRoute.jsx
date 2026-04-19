import React from "react";
import { useEffect, useState } from "react";
import { Navigate, useOutletContext } from "react-router-dom";
import axios from "axios"


function ProtectedRoute({ children }) {
    
    const {user} = useOutletContext()
    console.log("prot", user)
    if(!user){
        return  <Navigate to={"/"} replace />
    }
    
    return children
    
    
}

export default ProtectedRoute;