"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/login");
  };
  const [applications, setApplications] = useState(0);

  useEffect(() => {
    fetch("/api/application-count")
      .then((res) => res.json())
      .then((data) => setApplications(data.count));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="bg-white p-6 rounded-xl shadow-lg mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-black">
            Welcome, Soniya Rajpurohit
          </h1>

          <p className="text-gray-600 mt-2">
            CareerConnect Job Portal Dashboard
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-yellow-600 text-white px-5 py-2 rounded-lg shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 shadow-lg transition"
        >
          Logout
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-blue-600 text-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold">Total Jobs</h2>
          <p className="text-5xl mt-4">25</p>
        </div>

        <div className="bg-green-600 text-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold">Applied Jobs</h2>
          <p className="text-5xl mt-4">{applications}</p>
        </div>

        <div className="bg-purple-600 text-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold">Profile Completion</h2>
          <p className="text-5xl mt-4">80%</p>
        </div>
      </div>

      <div className="bg-white mt-10 p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-black">
          Recent Activity
        </h2>

        <ul className="space-y-3 text-black">
          <li>✅ New User Registered</li>
          <li>✅ New Job Added</li>
          <li>✅ Application Submitted</li>
          <li>✅ Company Posted a Job</li>
        </ul>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 mt-10">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-black">
            Latest Jobs
          </h2>

          <ul className="space-y-3 text-black">
            <li>💼 Frontend Developer</li>
            <li>💼 MERN Stack Developer</li>
            <li>💼 Python Developer</li>
            <li>💼 Full Stack Developer</li>
          </ul>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-black">
            Quick Actions
          </h2>

          <div className="space-y-3">
            <button className="w-full bg-blue-600 text-white p-3 rounded-lg">
              Add New Job
            </button>

            <button className="w-full bg-green-600 text-white p-3 rounded-lg">
              View Jobs
            </button>

            <button className="w-full bg-purple-600 text-white p-3 rounded-lg">
              Manage Users
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}