import { getDataFromToken } from "@/src/helpers/getDataFromToken";
import prisma from "@/src/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { use } from "react";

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

        // i will send the 
        /*
                regno  String     @id
        name   String
        age    Int      @default(0)
        branch Branch   // Reference to the Branch enum
        year   Int
        course Course   // Reference to the Course enum
        cpi    Float    @default(0.0)
        email  String   
        password String 
         */
        
        const responseData = {
            name:user.name,
            age:user.age,
            branch:user.branch,
            year:user.year,
            course:user.course,
            cpi:user.cpi,
            email:user.email,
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