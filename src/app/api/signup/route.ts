import prisma from "@/src/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    console.log("reached body ",body);
    const regno = typeof body.regno === "string" ? body.regno.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const age = Number(body?.age ?? 18);
    const year =Number(body?.year ?? 1);
    const cpi = Number(body?.cpi ?? 0);
    const password = body?.password.toString() ?? "";
    const branch = body?.branch ?? "CSE";
    const course = body?.course ?? "BTECH";
    const email = body.email ?? "";
    console.log(regno," ",name," ",password," ",email);

    if (!regno) {
      return NextResponse.json(
        { error: "regno is required" },
        { status: 400 }
      );
    }

    if (!name) {
      return NextResponse.json(
        { error: "name is required" },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { regno },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists with this regno" },
        { status: 409 }
      );
    }

    const salt = await bcrypt.genSalt(10);
    const encyptPassword = await bcrypt.hash(password,salt);

    const user = await prisma.user.create({
      data: {
        regno,
        email,
        name,
        age,
        year,
        cpi,
        branch,
        course,
        password:encyptPassword
      },
    });

    return NextResponse.json(
      { message: "User created successfully", user },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
