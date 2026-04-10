import prisma from "@/src/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
    try {
        console.log("reached the backend")
        const reqbody = await req.json();
        const regno = reqbody?.regno || ""; // Fixed naming to match your UI
        const password = reqbody?.password || "";

       
        const user = await prisma.user.findUnique({
            where: { regno },
        });

        if (!user) {
            return NextResponse.json({ message: "The user was not found" }, { status: 404 });
        }

        // 2. Compare Password (MUST await bcrypt.compare)
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return NextResponse.json({ message: "The password was wrong" }, { status: 401 });
        }

        const tokenData = { regno: user.regno };
        const token = jwt.sign(tokenData, process.env.TOKEN_SECRET!, { expiresIn: '1h' });

        // 4. Create Database Session 
        // We use new Date() and Date.now() for DateTime fields
        const now = new Date();
        const expirationDate = new Date(Date.now() + 3600 * 1000); // 1 hour from now

        // await prisma.session.create({
        //     data: {
        //         regno: user.regno,
        //         expires: expirationDate,
        //         access_time: now,
        //         ip: req.headers.get("x-forwarded-for") || "127.0.0.1",
        //     }
        // });

        // 5. Prepare Response and Set Cookie
        const response = NextResponse.json({
            message: "Login successful",
            success: true,
            token // Sending token in response as requested
        }, { status: 200 });

        response.cookies.set("token", token, {
            httpOnly: true,
            // secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 3600, // 1 hour in seconds
            path: "/",
        });

        return response;

    } catch (error: any) {
        console.error("Login Error:", error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}