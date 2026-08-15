import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    const user = await User.findOne({
      email,
      password,
    });

    if (!user) {
      return NextResponse.json({
        message: "Invalid Email or Password",
      });
    }

    return NextResponse.json({
      message: "Login Successful",
    });
  } catch (error) {
    return NextResponse.json({
      message: "Login Failed",
    });
  }
}