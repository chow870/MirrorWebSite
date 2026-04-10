import prisma from "@/src/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
export async function POST(req : NextRequest) {
    try {
        const reqBody = await req.json();
        const {token, newPassword} = reqBody;
        const tokenRecord = await prisma.verificationToken.findFirst({
            where: {
                token: token,
                expires: {
                    gt: new Date() // Check if the token is still valid
                }
            }
        });

        if(!tokenRecord) {
            return NextResponse.json({
                message:"Invalid or expired token"
            },{status:403});
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        await prisma.user.update({
            where: {
                regno: tokenRecord.regno
            },
            data: {
                password: hashedPassword
            }
        });

        // Optionally, you can delete the token after successful password reset
        await prisma.verificationToken.delete({
            where: {
                token: token
            }
        });

        return NextResponse.json({
            message:"Password has been reset successfully"
        },{status:200});
    } catch (error) {
        return NextResponse.json({
            message:"An error occurred while resetting the password"
        },{status:500});
    }

}