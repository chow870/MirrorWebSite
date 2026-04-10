import prisma from "@/src/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { use } from "react";



export async function POST(req : NextRequest) {
    try {
        console.log("reched the forgot password api");
        const reqBody = await req.json();
        const {regno} = reqBody;
        const user = await prisma.user.findFirst({
            where:{
                regno:regno
            }
        });

        if(!user) {
            return NextResponse.json({
                message:"invalid user"
            },{status:403});
        }
        
        // checking teh verifivcaton is alrady presernt
        const tokenRecord = await prisma.verificationToken.findFirst({
            where: {
                regno: regno,
                },
                orderBy: {
                expires: 'desc' // Get the most recent one if multiple exist
            }
        });
        if(tokenRecord && tokenRecord.expires > new Date()) {
            return NextResponse.json({
                message:"A password reset link has already been sent to your email. Please check your inbox.",
                token:tokenRecord.token
            },{status:200});
        }

        //else we will create a new token and send the email
        const token = Math.random().toString(36).substr(2, 8).toString(); // Generate a random token
        const expires = new Date(Date.now() + 3600); // Token expires 

        await prisma.verificationToken.create({
            data: {
                token,
                expires,
                user: { connect: { regno } 
            }
        }
        });
        
        // Here you would send the email containing the reset link with the token
        // For example: sendEmail(user.email, `Your password reset link: https://yourapp.com/reset-password?token=${token}`);   
        return NextResponse.json({
            message:"A password reset link has been sent to your email. Please check your inbox.",
            token:token
        },{status:200});
    } catch (error) {
        console.error("Error occurred while processing forgot password request:", error);
        return NextResponse.json({
            message:"An error occurred while processing your request."
        },{status:500});
    }
}