"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react"


export default function Signup(){
    const [cred, setCred] = useState({
        regno:"",
        email:"",
        name:"",
        password:"",
    });
    const router = useRouter();

    async function submitForm() {
        try {
            console.log("sending : ",cred);
            const resp = await axios.post("/api/signup",cred);
            alert(resp);
            router.push("/login");
            
        } catch (error) {
            console.error(error);

        }
    }

    return (

        <>
        <h1>Student Signup</h1>
           <div>
                <label className="block text-sm font-medium text-white">Reg No</label>
                <input
                type="text"
                required
                className="mt-1 w-full rounded-md border text-white border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                placeholder="e.g. 20241001"
                value={cred.regno}
                onChange={(e) => setCred({ ...cred, regno: e.target.value })}
                />

            </div>

             <div>
                <label className="block text-sm font-medium text-white">Email</label>
                <input
                type="text"
                required
                className="mt-1 w-full rounded-md border text-white border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                placeholder="e.g. a@mnnit.ac.in"
                value={cred.email}
                onChange={(e) => setCred({ ...cred, email: e.target.value })}
                />

            </div>
            <div>
                <label className="block text-sm font-medium text-white">Name</label>
                <input
                type="text"
                required
                className="mt-1 w-full rounded-md border text-white border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                placeholder="Name on your ICard"
                value={cred.name}
                onChange={(e) => setCred({ ...cred, name: e.target.value })}
                />

            </div>

             <div>
                <label className="block text-sm font-medium text-black">Password</label>
                <input
                type="password"
                required
                className="mt-1 w-full rounded-md border text-black border-gray-300 p-2 focus:border-blue-500 focus:outline-none"

                value={cred.password}
                onChange={(e) => setCred({ ...cred, password: e.target.value })}
                />
            </div>
            <button
                onClick={(e)=>{
                    submitForm();
                }}
                className="w-full rounded-md bg-blue-600 py-2 font-semibold text-white transition-colors hover:bg-blue-700"
            >
            Create Account
          </button>
        </>
    )

}