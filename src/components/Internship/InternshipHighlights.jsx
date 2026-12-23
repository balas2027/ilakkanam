import React from "react";
import styles from "../../css/Internship.module.css";

function InternshipHighlights() {
  const arr = [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
  ];
  const arr1 = [
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
  ];

  return (
    <div>
      <div className="xl:max-w-7xl mx-3 xl:mx-auto">
        <h1 className="mb-4 mt-20 text-center text-4xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-600 via-slate-900 to-slate-950 sm:text-5xl">
          Internship Program Highlights
        </h1>
        <p className="text-lg text-center max-w-2xl mx-auto mb-8">
          Discover our hands-on internship experiences designed to empower
          students with real-world skills and industry exposure.
        </p>

        <h1 className="text-3xl sm:text-4xl pt-5 font-bold">
          Internship Feedback
        </h1>

        <div className="max-w-7xl mx-auto relative py-3 sm:py-10  overflow-hidden">
          <div
            className={`flex space-x-6 ${styles["loop"]} ${styles["animate-scroll"]} px-4`}
          >
            {arr.map((images, index) => (
              <div
                key={index}
                className="hover:scale-102 transition-transform duration-300 ease-in-out"
              >
              </div>
            ))}
          </div>
        </div>

        <h1 className="text-3xl mt-5 sm:text-4xl font-bold">
          Certificate Distribution
        </h1>
        <div className="max-w-7xl mx-auto py-3 sm:py-10 overflow-hidden">
          <div
            className={`flex space-x-6 ${styles["loop"]} ${styles["animate-scroll1"]} px-4`}
          >
            {arr1.map((images, index) => (
              <div
                key={index}
                className="hover:scale-102 transition-transform duration-300 ease-in-out"
              >
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default InternshipHighlights;
