import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Application from "@/models/Application";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email, jobId } = await req.json();

    await Application.create({
      email,
      jobId,
    });

    return NextResponse.json({
      message: "Application Submitted Successfully",
    });
  } catch (error) {
    return NextResponse.json({
      message: "Application Failed",
    });
  }
}