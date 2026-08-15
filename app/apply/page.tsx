"use client";

import { useState } from "react";

export default function ApplyJob() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [jobTitle, setJobTitle] = useState("");

  const handleApply = async () => {
    const response = await fetch("/api/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        jobTitle,
      }),
    });

    const data = await response.json();
    alert(data.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-3xl font-bold text-center mb-6">
          Apply Job
        </h1>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-3 mb-4 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Job Title"
          className="w-full border p-3 mb-4 rounded"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />

        <button
          onClick={handleApply}
          className="w-full bg-blue-600 text-white p-3 rounded"
        >
          Apply
        </button>
      </div>
    </div>
  );
}