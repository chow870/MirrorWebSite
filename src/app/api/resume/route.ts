import { getDataFromToken } from "@/src/helpers/getDataFromToken";
import prisma from "@/src/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { use } from "react";

//to get the resume url of the user
export async function GET(req : NextRequest) {
    try {   
        const reqno = await getDataFromToken(req);
        const user = await prisma.user.findFirst({
            where:{
                regno:reqno
            }
        })
        if(!user){
            return NextResponse.json({
                message:"invalid user"
            },{status:403});
        }

        
        const responseData = {
            resumeUrl:user?.resumeUrl || ""
        }

        return NextResponse.json(responseData,{status:200});
        
    } catch (error) {
        return NextResponse.json({
            message:"An error occurred while fetching user data",
            error: error instanceof Error ? error.message : "Unknown error"
        },{status:500});
    }
}

// to patch the resume url of the user
export async function PATCH(req : NextRequest) {
    try {
        const reqno = await getDataFromToken(req);
        const {resumeUrl} = await req.json();
        const user = await prisma.user.findFirst({
            where:{
                regno:reqno
            }
        })
        if(!user){
            return NextResponse.json({
                message:"invalid user"
            },{status:403});
        }

        
        const updatedUser = await prisma.user.update({
            where:{
                regno:reqno
            },
            data:{
                resumeUrl:resumeUrl
            }
        })

        return NextResponse.json({
            message:"Resume URL updated successfully",
            resumeUrl:updatedUser.resumeUrl
        },{status:200});
        
    } catch (error) {
        return NextResponse.json({
            message:"An error occurred while updating resume URL",
            error: error instanceof Error ? error.message : "Unknown error"
        },{status:500});
     }
}   

// to remove the url of the resume of the user
export async function DELETE(req : NextRequest) {
    try {
        const reqno = await getDataFromToken(req);
        const user = await prisma.user.findFirst({
            where:{
                regno:reqno
            }
        })
        if(!user){
            return NextResponse.json({
                message:"invalid user"
            },{status:403});
        }

        
        const updatedUser = await prisma.user.update({
            where:{
                regno:reqno
            },
            data:{
                resumeUrl:""
            }
        })

        return NextResponse.json({
            message:"Resume URL removed successfully",
            resumeUrl:updatedUser.resumeUrl
        },{status:200});
        
    } catch (error) {
        return NextResponse.json({
            message:"An error occurred while removing resume URL",
            error: error instanceof Error ? error.message : "Unknown error"
        },{status:500});
     }
}