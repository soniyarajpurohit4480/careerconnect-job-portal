import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Application from "@/models/Application";

export async function GET() {
  try {
    await connectDB();

    const jobs = await Application.find();

    return NextResponse.json(jobs);
  } catch (error) {
    return NextResponse.json([]);
  }
}