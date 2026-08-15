import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <nav className="bg-blue-700 text-white p-4 shadow-lg">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-around gap-4">

            <h1 className="text-2xl md:text-3xl font-bold">
              🚀 CareerConnect
            </h1>

            <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
              <a href="/" className="hover:text-yellow-400">Home</a>
              <a href="/jobs" className="hover:text-yellow-400">Jobs</a>
              <a href="/dashboard" className="hover:text-yellow-400">Dashboard</a>
              <a href="/admin" className="hover:text-yellow-400">Admin</a>
              <a href="/about" className="hover:text-yellow-400">About</a>
              <a href="/contact" className="hover:text-yellow-400">Contact</a>
            </div>

            <div className="flex gap-3 justify-center">
              <a
                href="/login"
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:bg-gray-100 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 px-4 py-2 rounded-lg "
              >
                Login
              </a>

              <a
                href="/signup"
                className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-gray-100 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 px-4 py-2 rounded-lg "
              >
                Signup
              </a>
            </div>

          </div>
        </nav>


        {children}


        <footer className="bg-slate-900 text-white ">
          <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-3 gap-10">

            <div>
              <h2 className="text-2xl font-bold mb-4 hover:text-yellow-400 transition duration-300">
                🚀 CareerConnect
              </h2>
              <p className="text-gray-300 hover:text-yellow-400 hover:pl-2 transition duration-300">
                Find your dream job with top companies and
                build your future with CareerConnect.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold hover:text-yellow-400 hover:pl-2 transition duration-300 mb-4">
                Quick Links
              </h3>

              <ul className="space-y-2 text-gray-300">
                <li><a href="/" className="hover:text-yellow-400 hover:pl-2 transition-all duration-300">Home</a></li>
                <li><a href="/"className="hover:text-yellow-400 hover:pl-2 transition-all duration-300">Jobs</a></li>
                <li><a href="/"className="hover:text-yellow-400 hover:pl-2 transition-all duration-300">Dashboard</a></li>
                <li><a href="/"className="hover:text-yellow-400 hover:pl-2 transition-all duration-300">About</a></li>
                <li><a href="/"className="hover:text-yellow-400 hover:pl-2 transition-all duration-300">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold hover:text-yellow-400 hover:pl-2 transition duration-300 mb-4">
                Contact
              </h3>

              <p className="text-gray-300 hover:text-yellow-400 hover:pl-2 transition duration-300">
                📧 support@careerconnect.com
              </p>

              <p className="text-gray-300 hover:text-yellow-400 hover:pl-2 transition duration-300">
                📞 +91 9876543210
              </p>

              <p className="text-gray-300 hover:text-yellow-400 hover:pl-2 transition duration-300">
                📍 India
              </p>
            </div>

          </div>

          <div className="border-t border-gray-700 text-center hover:text-yellow-400 hover:pl-2 transition duration-300 py-4 text-gray-400">
            © 2026 CareerConnect | Developed by Soniya Rajpurohit
          </div>
        </footer>



      </body>
    </html>
  );
}