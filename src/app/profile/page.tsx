"use client";
import axios from "axios";
import { useEffect, useState } from "react"
import { resume } from "react-dom/server";
import { LogoutPage } from "../logout/page";

export default function ProfilePage(){
    const [defaultData,setDefaultData] = useState({
    name: "",
    age: 0,
    branch: "",
    year: 0,
    course: "",
    cpi: 0.0,
    email: "",
    resumeUrl: ""
    });
    const [isLoading, setIsLoading]    = useState(true);
    const [isEror,setError] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    useEffect( () =>{
        async function fetchMe() {
            try {
                const response = await axios.get("/api/me");
                console.log(response);
                setDefaultData(response.data);
                setIsLoading(false);

            } catch (error:any) {
                setError(true);
                setErrorMessage(error?.errorMessage||"some issue while loading the details, Retry Later !!!");
                setIsLoading(false);
            }
        
        }
        fetchMe();
    },[])



    if(isLoading) {
        return(
            <>
                <h1>Loading page for you !!!!</h1>
            </>
        )
    }
    return(
        <>
            {isEror ? <p>{errorMessage}</p> :  <>
                <h1>Profile Page</h1>
                <p>Name : {defaultData?.name||"default"}</p>
                <p>Age : {defaultData?.age||0}</p>
                <p>Branch : {defaultData?.branch||"default"}</p>
                <p>Year : {defaultData?.year||0}</p>
                <p>Course : {defaultData?.course||"default"}</p>
                <p>CPI : {defaultData?.cpi||0.0}</p>
                <p>Email : {defaultData?.email||"default"}</p>
                <p>Resume : {defaultData?.resumeUrl ? <a href={defaultData.resumeUrl} target="_blank" rel="noopener noreferrer">View Resume</a> : "No resume uploaded"}</p>
                <LogoutPage/>
            </> }
           
            
        </>
    )
}