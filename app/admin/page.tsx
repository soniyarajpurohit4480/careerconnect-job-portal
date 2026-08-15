"use client";

import { useState } from "react";

export default function AdminPage() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");

  const addJob = async () => {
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

    setTitle("");
    setCompany("");
    setLocation("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[450px]">
        <h1 className="text-3xl font-bold text-center text-black mb-6">
          Admin Panel
        </h1>

        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-3 rounded mb-4 text-black"
        />

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full border p-3 rounded mb-4 text-black"
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full border p-3 rounded mb-4 text-black"
        />

        <button
          onClick={addJob}
          className="w-full bg-blue-600 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-white p-3 rounded-lg"
        >
          Add Job
        </button>
      </div>
    </div>
  );
}