import React from "react";
import { education } from "../data/portfolio";

const Education = () => {
  return (
    <section id="education" className="w-full py-20 border-b border-[#26262A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-12">
         
          <h2 className="mt-2 text-3xl font-bold text-white tracking-tight">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-4">
              Academic Education
            </h3>
            <div className="space-y-4">
              {education.degrees.map((degree) => (
                <div
                  key={degree.id}
                  className="bg-[#121214] border border-[#26262A] rounded-xl p-6"
                >
                  <span className="inline-block text-xs font-medium text-[#2563EB] bg-[#0A0A0B] border border-[#26262A] px-2.5 py-1 rounded mb-3">
                    {degree.period}
                  </span>
                  <h4 className="text-lg font-bold text-white">
                    {degree.title}
                  </h4>
                  <p className="text-sm text-zinc-300 mt-1">
                    {degree.institution}
                  </p>
                  <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                    {degree.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-4">
              Professional Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {education.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-[#121214] border border-[#26262A] rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs text-zinc-500 uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                    <h4 className="text-base font-bold text-white mt-1 mb-2">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {cert.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;