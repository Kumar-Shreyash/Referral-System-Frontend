import React from "react";

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* Navbar */}
      <nav className="py-5 px-10 flex justify-between items-center bg-white shadow">
        <h1 className="text-2xl font-bold text-blue-600">Referral System</h1>
        <div className="space-x-6">
          <a href="/login" className="text-gray-600 hover:text-blue-600">Login</a>
          <a
            href="/signup"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Signup
          </a>
        </div>
      </nav>

        {/* body */}
      <section className="px-10 py-20 flex flex-col md:flex-row items-center">
        <div className="flex-1">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Refer Candidates
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Help companies discover top talent while earning incentives for every
            successful referral.
          </p>
          <a
            href="/signup"
            className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700"
          >
            Get Started
          </a>
        </div>
        
        <div className="flex-1 mt-10 md:mt-0">
          <img
            src="https://cdn-icons-png.flaticon.com/512/9131/9131523.png"
            alt="referral"
            className="w-80 mx-auto"
          />
        </div>
      </section>

      {/* How It Works */}
<section className="px-10 py-16 bg-white">
  <h3 className="text-3xl font-semibold text-center">How It Works</h3>
  <div className="mt-10 grid md:grid-cols-2 gap-8 text-center">
    <div className="p-6 shadow rounded bg-gray-50">
      <h4 className="font-bold text-xl">1. Refer a Candidate</h4>
      <p className="text-gray-600 mt-3">
        Submit a candidate with their details & job role.
      </p>
    </div>
    <div className="p-6 shadow rounded bg-gray-50">
      <h4 className="font-bold text-xl">2. Track Status</h4>
      <p className="text-gray-600 mt-3">
        Monitor your referral’s application progress in real-time.
      </p>
    </div>
  </div>
</section>

      {/* Features */}
      <section className="px-10 py-16">
        <h3 className="text-3xl font-semibold text-center">Features</h3>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "Easy referral submissions",
            "Track all your referrals",
            "Real-time status updates",
            "Secure login system",
            "Fast & responsive design",
          ].map((text, i) => (
            <div key={i} className="p-6 shadow rounded bg-white">
              <p className="font-medium">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 bg-gray-200 text-center text-gray-600">
        © {new Date().getFullYear()} Referral System — All Rights Reserved.
      </footer>
    </div>
  );
};

