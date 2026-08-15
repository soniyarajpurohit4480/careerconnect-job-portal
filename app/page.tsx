"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="min-h-screen bg-gray-100">



      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="flex flex-col md:flex-row items-center justify-center justify-between gap-16 md:gap-24">

          <div className="md:w-1/2 pl-8 md:pl-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 whitespace-nowrap">
              Find Your Dream Job
            </h1>

            <p className="text-xl md:text-xl mb-8 ml-6">
              Discover thousands of opportunities from top companies.
            </p>

            <div className="flex justify-center">
              <Link href="/jobs">
            <button className="bg-white text-blue-700 px-8 py-4 rounded-xl hover:scale-105 transition font-bold">
              Explore Jobs
            </button>
            </Link>
          </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 rounded-[35px]">
            <img
              src="/job.png"
              alt="Career Growth"
              className="w-full max-w-md rounded-[25px]"
            />
          </div>

        </div>
      </section>


      <section className="grid md:grid-cols-4 gap-6 p-10">
        <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center">
          <h2 className="text-4xl font-bold text-blue-600">1000+</h2>
          <p className="text-black">Jobs Available</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center">
          <h2 className="text-4xl font-bold text-green-600">500+</h2>
          <p className="text-black">Users</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center">
          <h2 className="text-4xl font-bold text-purple-600">100+</h2>
          <p className="text-black">Companies</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center">
          <h2 className="text-4xl font-bold text-red-600">50+</h2>
          <p className="text-black">Recruiters</p>
        </div>
      </section>


      <section className="p-12">
        <h2 className="text-4xl font-bold text-center mb-10 text-black">
          Featured Jobs
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-2xl font-bold text-black">
              Frontend Developer
            </h3>
            <p className="mt-2 text-gray-700">
              Google • Bangalore
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-2xl font-bold text-black">
              MERN Stack Developer
            </h3>
            <p className="mt-2 text-gray-700">
              Microsoft • Hyderabad
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300">
            <h3 className="text-2xl font-bold text-black">
              Python Developer
            </h3>
            <p className="mt-2 text-gray-700">
              Infosys • Jaipur
            </p>
          </div>
        </div>
      </section>


      <section className="p-12 bg-white">
        <h2 className="text-4xl  font-bold text-center mb-10 text-black">
          Our Services
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-gray-100 p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center">
            <h3 className="text-xl font-bold text-black">💼 Job Search</h3>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center">
            <h3 className="text-xl font-bold text-black">📝 Resume Builder</h3>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center">
            <h3 className="text-xl font-bold text-black">🎯 Career Guidance</h3>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center">
            <h3 className="text-xl font-bold text-black">🚀 Fast Hiring</h3>
          </div>
        </div>
      </section>


      <section className="p-12">
        <h2 className="text-4xl font-bold text-center mb-10 text-black">
          Why Choose CareerConnect?
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center text-black">
            💼 Easy Job Search
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center text-black">
            🚀 One Click Apply
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center text-black">
            🔒 Secure Platform
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-center text-black">
            🏢 Trusted Companies
          </div>
        </div>
      </section>


      <section className="bg-white py-16">
        <h2 className="text-4xl font-bold text-center text-black mb-12">
          Top Companies Hiring
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 px-6">

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center">
            <img src="/google.png" alt="Google" className="h-14 mx-auto object-contain"/>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center">
            <img src="/Microsoft logo.png" alt="Microsoft" className="h-24 mx-auto object-contain" />
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <img src="/amazon-icon-.png" alt="Amazon" className="h-24 mx-auto" />
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl shadow-lg hover:shadow-2xl flex items-center justify-center hover:scale-105 transition-all duration-300">
            <img src="/infosys.png" alt="Infosys" className="h-14 mx-auto" />
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl shadow-lg hover:shadow-2xl flex items-center justify-center hover:scale-105 transition-all duration-300">
            <img src="/Tata-Consultancy-logo.png" alt="TCS" className="h-14 mx-auto" />
          </div>

        </div>
      </section>


      <section className="p-12">
        <h2 className="text-4xl font-bold text-center mb-10 text-black">
          Frequently Asked Questions
        </h2>

        <div className="max-w-4xl mx-auto space-y-4">

          <div className="border rounded-xl shadow hover:shadow-xl transition-all duration-300">
            <button
              className="w-full text-left p-5 flex shadow hover:shadow-xl transition-all duration-300 justify-between"
              onClick={() => setOpen(open === 1 ? null : 1)}
            >
              How do I apply for a job?
              <span>{open === 1 ? "-" : "+"}</span>
            </button>

            {open === 1 && (
              <div className="p-5 border-t shadow hover:shadow-xl transition-all duration-300 text-gray-700">
                Create an account, login and click Apply Now.
              </div>
            )}
          </div>

          <div className="border rounded-xl shadow hover:shadow-xl transition-all duration-300">
            <button
              className="w-full text-left p-5  flex justify-between"
              onClick={() => setOpen(open === 2 ? null : 2)}
            >
              Is CareerConnect free?
              <span>{open === 2 ? "-" : "+"}</span>
            </button>

            {open === 2 && (
              <div className="p-5 border-t text-gray-700">
                Yes, CareerConnect is completely free.
              </div>
            )}
          </div>

        </div>
      </section>

      <section className="bg-gray-100 py-12">
        <h2 className="text-4xl font-bold text-center text-black mb-10">
          What Our Users Say
        </h2>

        <div className="grid md:grid-cols-3 gap-6 px-8">

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300">
            <p className="text-gray-700">
              "CareerConnect helped me find my first job quickly."
            </p>
            <h3 className="mt-4 font-bold text-black">
              ⭐ Rahul Sharma
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300">
            <p className="text-gray-700">
              "The platform is easy to use and very helpful."
            </p>
            <h3 className="mt-4 font-bold text-black">
              ⭐ Priya Verma
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300">
            <p className="text-gray-700">
              "I got multiple interview opportunities."
            </p>
            <h3 className="mt-4 font-bold text-black">
              ⭐ Aman Singh
            </h3>
          </div>

        </div>
      </section>


      <section className="bg-blue-700 text-white text-center py-16">
        <h2 className="text-4xl font-bold mb-4">
          Stay Updated
        </h2>

        <p className="mb-6">
          Get the latest job alerts directly in your inbox.
        </p>

        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          className="py-3 px-4 shadow-lg text-black font-bold hover:scale-110 hover:shadow-2xl bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 rounded ml-3 bg-green-400 text-center"
        />

        <button
          onClick={() => {
            const email = (
              document.getElementById("email") as HTMLInputElement
            ).value;

            if (email === "") {
              alert("Please enter your email");
            } else if (!email.includes("@")) {
              alert("Please enter a valid email");
            } else {
              alert("Subscribed Successfully!");
            }
          }}
          className="bg-yellow-400 text-black px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 rounded ml-3"
        >
          Subscribe
        </button>
      </section>

    </div>
  );
}