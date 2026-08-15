import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

      <h1 className="text-8xl font-bold text-blue-600">
        404
      </h1>

      <h2 className="text-3xl font-bold text-black mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-600 mt-3">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link href="/">
        <button className="mt-6 bg-blue-600 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 text-white px-6 py-3 rounded-lg">
          Go Back Home
        </button>
      </Link>

    </div>
  );
}