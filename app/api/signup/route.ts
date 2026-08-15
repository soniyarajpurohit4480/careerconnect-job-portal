import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const user = await User.create({
      name: body.name,
      email: body.email,
      password: body.password,
    });

    return NextResponse.json({
      message: "User saved successfully",
      user,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Error saving user",
    });
  }
}