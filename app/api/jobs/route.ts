import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Job from "../../../models/Job";

export async function GET() {
  try {
    await connectDB();

    const jobs = await Job.find();

    return NextResponse.json(jobs);
  } catch (error) {
    return NextResponse.json({
      message: "Error fetching jobs",
    });
  }
}