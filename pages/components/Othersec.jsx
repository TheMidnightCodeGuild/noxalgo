import React from "react";

const MINDALGO_URL = "https://mindalgo.noxalgo.in";

const highlights = [
  {
    title: "Built on real science",
    text: "Research-grade instruments, percentile norms and answer-quality checks: the methods psychologists use.",
  },
  {
    title: "Specific, not vague",
    text: "Every line of a report depends on your actual scores, including the less flattering parts.",
  },
  {
    title: "Honest pricing",
    text: "Free results for everyone. Optional full reports with the price shown before you start.",
  },
];

const tests = [
  "Core Traits (Big Five)",
  "Mindalgo Type",
  "Enneagram",
  "DISC Work Style",
  "Career Interests",
  "Attachment Style",
  "Emotional Intelligence",
];

const Mindalgo = () => {
  return (
    <section
      id="mindalgo"
      className="w-full py-16 sm:py-24 lg:py-40 sm:mt-0 mt-32 px-4 sm:px-8 md:px-16 lg:px-32">
      <div className="w-[100px] sm:w-[150px] h-[3px] bg-[#fffff0] mb-3 sm:mb-5"></div>
      <h2 className="text-2xl sm:text-3xl md:text-4xl uppercase font-semibold text-left mb-8 sm:mb-12 md:mb-16 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        Our Ventures
      </h2>

      <div className="lg:max-w-[1400px] mx-auto rounded-2xl sm:rounded-3xl border border-neutral-700 bg-gradient-to-br from-neutral-900 via-black to-[#0b1a33] p-6 sm:p-10 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-gray-400 mb-4">
              A venture by NOXALGO
            </p>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white mb-4">
              Mindalgo
            </h3>
            <p className="text-lg sm:text-xl text-gray-300 mb-6">
              The science of you, decoded.
            </p>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-8">
              Mindalgo is a brand of NOXALGO that offers free, science-backed
              personality, relationship and career tests, built on real
              psychology rather than horoscopes. Results are free, specific to
              your answers, and honest about what they can and can&apos;t tell
              you.
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {tests.map((test) => (
                <span
                  key={test}
                  className="text-xs sm:text-sm text-gray-300 border border-neutral-700 rounded-full px-3 py-1">
                  {test}
                </span>
              ))}
            </div>

            <a
              href={MINDALGO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#fffff0] text-black font-medium rounded-full px-6 py-3 hover:bg-white transition-colors">
              Visit Mindalgo
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="flex flex-col gap-4 sm:gap-6 justify-center">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="relative group/feature rounded-xl border border-neutral-800 bg-black/40 p-5 sm:p-6">
                <div className="absolute left-0 top-6 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-700 group-hover/feature:bg-[#FFFFF0] transition-all duration-200"></div>
                <h4 className="text-lg sm:text-xl font-semibold text-neutral-100 mb-2 group-hover/feature:translate-x-2 transition duration-200">
                  {item.title}
                </h4>
                <p className="text-sm sm:text-base text-gray-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mindalgo;
