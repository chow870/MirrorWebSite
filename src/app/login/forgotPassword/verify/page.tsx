"use client";

import axios from "axios";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
export default function VerifyPage() {
  const searchParams = useSearchParams();
  
  const [password, setPassword] = useState("");
  // This "grabs" the token from the URL
  const token = searchParams.get("vToken");

    async function handleForgotPassword() {
        try {
            const response = await axios.post("/api/forgotPassword/verify", { token, newPassword: password });
            console.log(response);
            // Handle the response as needed, e.g., show a success message or redirect
            
        } catch (error) {
            console.error(error);
        }
    }
  return (
    <div className="p-8 text-center">
      <h1 className="text-xl font-bold">Verifying Token</h1>
      <p className="mt-2 text-gray-600">
        Token found: <span className="font-mono bg-gray-100 p-1">{token}</span>
        <label htmlFor="newPassword">New password:</label>
        <input
            type="password"
            id="newPassword"
            className=" border-amber-50 p-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />
        <button 
        onClick={()=>{
            handleForgotPassword();
        }}
        className="p-3 bg-blue-400 focus:ring-2 focus:ring-blue-500 focus:outline-none rounded-md text-white mt-4">Reset Password</button>
      </p>
      
      {/* You would usually trigger a useEffect here to verify the token via API */}
    </div>
  );
}