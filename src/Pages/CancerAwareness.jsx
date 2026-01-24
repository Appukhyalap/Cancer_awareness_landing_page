import React, { useEffect, useState } from "react";

const CancerAwareness = () => {
  const [quote, setQuote] = useState("Loading inspirational quote...");
  const [author, setAuthor] = useState("");

  useEffect(() => {
    const loadQuote = async () => {
      try {
        const res = await fetch("https://api.quotable.io/random");
        const data = await res.json();
        setQuote(data.content);
        setAuthor(data.author);
      } catch (err) {
        console.error("Failed to load quote:", err);
        setQuote(
          "Stay strong. You are braver than you feel and stronger than you know...!"
        );
        setAuthor("AppuKhyalap");
      }
    };

    loadQuote();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for reaching out. We have received your message.");
    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950 text-gray-100 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 md:mb-0">
            Cancer Awareness & Support
          </h1>
          <span className="text-base text-gray-400 font-medium">
            Hope • Strength • Community
          </span>
        </header>

        {/* Hero Section */}
        <section className="mb-10 md:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-6">
                Early awareness can save lives.
              </h2>
              <div className="space-y-4 text-gray-300">
                <p className="text-base md:text-lg leading-relaxed">
                  Every year, millions of people are affected by cancer. Early
                  detection, regular screenings, and emotional support make a
                  huge difference. Together we can spread awareness, support
                  patients, and stand with families during their journey.
                </p>
                <p className="text-base md:text-lg leading-relaxed">
                  Learn the warning signs, support local campaigns, and
                  encourage conversations about physical and mental health.
                  Small actions create meaningful impact.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl lg:rounded-2xl p-6 md:p-8 text-white shadow-2xl">
              <div className="h-full flex flex-col justify-center">
                <h2 className="text-xl md:text-2xl font-bold mb-4">
                  Join the Awareness Movement
                </h2>
                <p className="text-sm md:text-base opacity-90">
                  Share information, volunteer, or simply listen to someone who
                  is going through treatment. Your voice can bring hope and
                  courage.
                </p>
                <button className="mt-6 md:mt-8 bg-white text-orange-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 active:scale-95">
                  Get Involved Today
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Info & Contact Section */}
        <section className="mb-10 md:mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Warning Signs Card */}
            <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 md:p-8 shadow-lg">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6">
                Key Warning Signs
              </h2>
              <ul className="space-y-3 mb-6">
                {[
                  "Unexplained weight loss or fatigue",
                  "Persistent cough, pain, or bleeding",
                  "New or changing lumps, moles, or skin marks",
                  "Difficulty swallowing or persistent indigestion",
                  "Changes in bowel or bladder habits",
                  "Persistent hoarseness or unexplained fever",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-red-400 mr-3 mt-1">•</span>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                <p className="text-sm text-gray-400 italic">
                  These signs do not always mean cancer, but they should never
                  be ignored. Always consult a medical professional for proper
                  diagnosis.
                </p>
              </div>
            </div>

            {/* Contact Form Card */}
            <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 md:p-8 shadow-lg">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6">
                Contact Us
              </h2>
              <p className="text-gray-400 mb-6 md:mb-8">
                Have a question or want to participate in an awareness event?
                Leave us a message and we'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="John Smith"
                    className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    required
                    placeholder="How can we help you? Share your thoughts or questions..."
                    className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="mb-10 md:mb-16">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Daily Inspiration
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A small reminder to stay strong, hopeful, and kind—one day at a
              time.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 md:p-8 shadow-lg max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="text-xl md:text-2xl text-gray-300 italic mb-6">
                "{quote}"
              </div>
              {author && (
                <div className="text-lg font-medium text-orange-400">
                  — {author}
                </div>
              )}
              <button
                onClick={() => {
                  fetch("https://api.quotable.io/random")
                    .then((res) => res.json())
                    .then((data) => {
                      setQuote(data.content);
                      setAuthor(data.author);
                    })
                    .catch(() => {
                      setQuote(
                        "Strength doesn't come from what you can do. It comes from overcoming the things you once thought you couldn't."
                      );
                      setAuthor("");
                    });
                }}
                className="mt-6 md:mt-8 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 px-5 rounded-lg transition-all duration-300"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                New Quote
              </button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-10 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
            Impact in Numbers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { label: "Lives Touched", value: "10,000+", color: "text-blue-400" },
              { label: "Awareness Events", value: "250+", color: "text-green-400" },
              { label: "Support Groups", value: "45", color: "text-purple-400" },
              { label: "Volunteers", value: "1,200+", color: "text-orange-400" },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 text-center hover:bg-slate-800 transition-all duration-300"
              >
                <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">JC</span>
                </div>
                <span className="text-xl font-bold text-white">
                  Jarurat Care
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Together we can make a difference in the fight against cancer.
              </p>
            </div>

            <div className="flex gap-4">
              {["Twitter", "Facebook", "Instagram", "LinkedIn"].map(
                (platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {platform}
                  </a>
                )
              )}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800 text-center">
            <p className="text-sm text-gray-500">
              This page is for awareness only and does not replace professional
              medical advice. Please consult your doctor for any health concerns.
              © {new Date().getFullYear()} Jarurat Care. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default CancerAwareness;