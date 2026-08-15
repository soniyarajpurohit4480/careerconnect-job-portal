"use client";

import { useState, use } from "react";

export default function JobDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [loading, setLoading] = useState(false);

  const applyJob = async () => {
    setLoading(true);

    const response = await fetch("/api/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "soniya@gmail.com",
        jobId: id,
      }),
    });

    const data = await response.json();

    alert(data.message);

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold text-black mb-6">
          Job Details
        </h1>

        <h2 className="text-2xl font-semibold text-blue-600 mb-4">
          Frontend Developer
        </h2>

        <p className="text-gray-700 mb-2">
          <strong>Job ID:</strong> {id}
        </p>

        <p className="text-gray-700 mb-2">
          <strong>Company:</strong> Google
        </p>

        <p className="text-gray-700 mb-2">
          <strong>Location:</strong> Bangalore
        </p>

        <p className="text-gray-700 mb-2">
          <strong>Salary:</strong> ₹8 LPA
        </p>

        <p className="text-gray-700 mt-6">
          We are looking for a Frontend Developer with knowledge of HTML,
          CSS, JavaScript, React and Next.js.
        </p>

        <button
          onClick={applyJob}
          disabled={loading}
          className="mt-8 bg-blue-600 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-white px-6 py-3 rounded-lg"
        >
          {loading ? "Applying..." : "Apply Job"}
        </button>
      </div>
    </div>
  );
}