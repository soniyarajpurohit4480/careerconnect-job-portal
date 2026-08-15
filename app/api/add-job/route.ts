import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Job from "@/models/Job";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const job = await Job.create({
      title: body.title,
      company: body.company,
      location: body.location,
    });

    return NextResponse.json({
      message: "Job Added Successfully",
      job,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Error Adding Job",
    });
  }
}