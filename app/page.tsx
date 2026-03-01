export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            Operator<span className="text-yellow-500">Mitra</span>
          </h1>
          <nav className="space-x-6 hidden md:block">
            <a href="#" className="hover:text-yellow-500">Home</a>
            <a href="#" className="hover:text-yellow-500">Hire Operator</a>
            <a href="#" className="hover:text-yellow-500">Register</a>
            <a href="#" className="hover:text-yellow-500">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 px-6 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Hire Verified Construction Equipment Operators
        </h2>
        <p className="text-lg mb-8">
          Trusted Construction Operators, One Click Away.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4 max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="Search Equipment (JCB, Crane, Excavator...)"
            className="p-3 rounded text-black w-full"
          />
          <input
            type="text"
            placeholder="Enter Location"
            className="p-3 rounded text-black w-full"
          />
          <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800">
            Search
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-12">Why Choose OperatorMitra?</h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 shadow-lg rounded-lg">
              <h4 className="text-xl font-semibold mb-4">Verified Operators</h4>
              <p>Skilled and experienced operators for all major construction equipment.</p>
            </div>

            <div className="p-6 shadow-lg rounded-lg">
              <h4 className="text-xl font-semibold mb-4">Fast Hiring</h4>
              <p>Connect instantly and reduce project delays with quick hiring.</p>
            </div>

            <div className="p-6 shadow-lg rounded-lg">
              <h4 className="text-xl font-semibold mb-4">Free Registration</h4>
              <p>Operators can register for free and get job opportunities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-16 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">
          Join India’s First Construction Operator Network
        </h3>
        <button className="bg-yellow-500 text-white px-8 py-3 rounded text-lg hover:bg-yellow-600">
          Register Now
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-8">
        <p className="mb-2 text-lg font-semibold">
          OperatorMitra
        </p>
        <p>MSME Registered | UDYAM-WB-02-0047928</p>
        <p className="mt-4 text-sm text-gray-400">
          © 2026 OperatorMitra. All rights reserved.
        </p>
      </footer>

    </main>
  );
}