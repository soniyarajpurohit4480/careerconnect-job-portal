"use client";

export default function Contact() {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white p-10 rounded-xl shadow-lg">

        <h1 className="text-5xl font-bold text-center text-blue-600 mb-8">
          Contact Us
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-4 rounded-lg text-black"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-4 rounded-lg text-black"
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full border p-4 rounded-lg text-black"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 text-white shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 px-6 py-3 rounded-lg"
          >
            Send Message
          </button>

        </form>

      </div>
    </div>
  );
}