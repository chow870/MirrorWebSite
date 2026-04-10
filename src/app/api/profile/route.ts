import { getDataFromToken } from "@/src/helpers/getDataFromToken";
import prisma from "@/src/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { use } from "react";


// this it to udpate the password
export async function PATCH(req : NextRequest) {
    try {   
        const reqno = await getDataFromToken(req);
        const reqBody = await req.json();
        const {password,newPassword} = reqBody;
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

        const isValid = bcrypt.compare(password,user.password);
        if(!isValid){
            return NextResponse.json({message:
                "some issue with the user"
            },{status:403})
        }
        const salt = await bcrypt.genSalt(10);
        const newHasedPasssword = await bcrypt.hash(newPassword,salt);

        await prisma.user.update({
            where:{regno:reqno},
            data:{
                password:newHasedPasssword
            }
        })

        return NextResponse.json({message:"password updated successfully"},{status:200});
       
    } catch (error) {
        return NextResponse.json({
            message:"An error occurred while fetching user data",
            error: error instanceof Error ? error.message : "Unknown error"
        },{status:500});
    }
}