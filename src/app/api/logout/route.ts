import { getDataFromToken } from "@/src/helpers/getDataFromToken";
import prisma from "@/src/lib/prisma";
import { NextRequest, NextResponse } from "next/server";



export async function POST(req : NextRequest) {
    try {
        const regno = await getDataFromToken(req);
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
        const Response = NextResponse.json({
            message:"Logout successful",
        },{status:200});

        Response.cookies.set("token","",{
            httpOnly:true,
            // secure:true,
            sameSite:"strict",
            expires:new Date(0) // Set the cookie to expire in the past
        });
        return Response;

    } catch (error) {
        return NextResponse.json({
            message:"Error occurred during logout"
        },{status:500});
    }

}
