"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-5xl text-black font-bold mb-10">
        Available Jobs
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {jobs
          .filter(
            (job: any) => job.title === "Frontend Developer"
          )
          .map((job: any) => (
            <div
              key={job._id}
              className="bg-white p-6 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border border-gray-200"
            >
              <div className="mb-4">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Frontend
                </span>
              </div>

              <h2 className="text-3xl text-black font-bold mb-3">
                {job.title}
              </h2>

              <p className="text-gray-700 text-lg font-medium">
                {job.company}
              </p>

              <p className="text-gray-500 mb-5">
                📍 {job.location}
              </p>

              <Link href={`/jobs/${job._id}`}>
                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
                  View Details
                </button>
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}