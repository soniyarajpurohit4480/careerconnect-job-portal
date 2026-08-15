export default function About() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto bg-white p-10 rounded-xl shadow-lg">

        <h1 className="text-3xl md:text-5xl font-bold text-center text-blue-600 mb-8 break-words">
          About CareerConnect
        </h1>

        <p className="text-xl text-gray-700 mb-6">
          CareerConnect is a modern Job Portal platform that helps job seekers
          find their dream jobs and allows companies to post job opportunities.
        </p>

        <p className="text-xl text-gray-700 mb-10">
          Our mission is to connect talented candidates with top companies
          through a simple and efficient hiring process.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-blue-100 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 p-6 rounded-xl text-center shadow">
            <h2 className="text-4xl font-bold text-blue-700">
              100+
            </h2>
            <p className="text-black text-lg mt-2">
              Jobs Posted
            </p>
          </div>

          <div className="bg-green-100 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 p-6 rounded-xl text-center shadow">
            <h2 className="text-4xl font-bold text-green-700">
              200+
            </h2>
            <p className="text-black text-lg mt-2">
              Candidates
            </p>
          </div>

          <div className="bg-yellow-100 p-6 shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 rounded-xl text-center shadow">
            <h2 className="text-4xl font-bold text-yellow-700">
              50+
            </h2>
            <p className="text-black text-lg mt-2">
              Companies
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}