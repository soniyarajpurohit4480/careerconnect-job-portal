import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Application from "@/models/Application";

export async function GET() {
  try {
    await connectDB();

    const count = await Application.countDocuments();

    return NextResponse.json({
      count,
    });
  } catch (error) {
    return NextResponse.json({
      count: 0,
    });
  }
}