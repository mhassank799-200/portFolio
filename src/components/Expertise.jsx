import React from "react";
import { skills } from "../data/portfolio";

const Expertise = () => {
  return (
    <section id="skills" className="w-full py-20 border-b border-[#26262A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-12">
         
          <h2 className="mt-2 text-3xl font-bold text-white tracking-tight">
            Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="bg-[#121214] border border-[#26262A] hover:border-zinc-700 rounded-xl p-6 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#2563EB]">
                    0{skill.id}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#26262A]" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {skill.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {skill.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;