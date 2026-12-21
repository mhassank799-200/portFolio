import React from "react";
import { experience } from "../data/portfolio";

const Experience = () => {
  return (
    <section id="experience" className="w-full py-20 border-b border-[#26262A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-12">
          
          <h2 className="mt-2 text-3xl font-bold text-white tracking-tight">
            Experience
          </h2>
        </div>

        <div className="relative border-l border-[#26262A] ml-3 pl-8 space-y-10">
          {experience.map((item) => (
            <div key={item.id} className="relative">
              <span className="absolute -left-[37px] top-1.5 w-3 h-3 rounded-full bg-[#2563EB] ring-4 ring-[#0A0A0B]" />
              <div className="bg-[#121214] border border-[#26262A] rounded-xl p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-[#26262A]">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-zinc-300 mt-1">
                      {item.organization}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <span className="inline-block text-xs font-semibold text-[#2563EB] bg-[#0A0A0B] border border-[#26262A] px-3 py-1 rounded-md">
                      {item.period}
                    </span>
                    <p className="text-xs text-zinc-500 mt-1.5">
                      {item.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-zinc-400 leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-500 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;