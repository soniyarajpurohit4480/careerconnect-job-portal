"use client";

import { useState } from "react";

export default function AddJob() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");

  const handleAddJob = async () => {
    const response = await fetch("/api/add-job", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        company,
        location,
      }),
    });

    const data = await response.json();

    alert(data.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-3xl font-bold text-center mb-6">
          Add Job
        </h1>

        <input
          type="text"
          placeholder="Job Title"
          className="w-full border p-3 mb-4 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Company Name"
          className="w-full border p-3 mb-4 rounded"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          className="w-full border p-3 mb-4 rounded"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <button
          onClick={handleAddJob}
          className="w-full bg-green-600 text-white p-3 rounded"
        >
          Add Job
        </button>
      </div>
    </div>
  );
}