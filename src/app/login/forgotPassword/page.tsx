"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";



export default function ForgotPasswordPage(){  
    const [regno,setRegno] = useState("");
    const [vToken,setVToken] = useState("");
    const route = useRouter();
    async function handleForgotPassword() { 
       try {
        // Here you would typically make an API call to request a password reset
            const response = await axios.post("/api/forgotPassword", { regno });      
            console.log(response);  
            setVToken(response.data.token); // Store the token in state
            route.push(`/login/forgotPassword/verify?vToken=${response.data.token}`); // Redirect to the verification page with the token as a query parameter
       } catch (error) {
            console.error(error);
       } 
    }
    
    return (
        <>
            <h1>Forgot Password Page</h1>
            <p>Here you can reset your password if you have forgotten it.</p>
            <p>Please enter your registered email address to receive a password reset link.</p>
            <br/>
            <label htmlFor="regno">Registration Number:</label>
            <br/>
            <input
                type="text"
                id="regno"
                value={regno}
                onChange={(e) => setRegno(e.target.value)}
                className=" border-amber-50 p-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <br/>
            <button
            className="p-3 bg-blue-400 focus:ring-2 focus:ring-blue-500 focus:outline-none rounded-md text-white mt-4"
                onClick={() => {
                    // Here you would typically make an API call to request a password reset
                    handleForgotPassword();
                }}
            >Send Reset Link</button>
            {/* You can add a form here to handle the password reset process */}
        </>
    )
}

