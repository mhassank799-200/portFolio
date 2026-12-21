import React from "react";
import profileImg from "../assets/img.jpg";

const Hero = () => {
  return (
    <section className="w-full py-16 md:py-24 border-b border-[#26262A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#2563EB] bg-[#121214] border border-[#26262A] px-3 py-1.5 rounded-md mb-6">
              AVAILABLE FOR AI ENGINEER ROLES
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
             Hassan Khan
            </h1>

            <h2 className="mt-3 text-xl sm:text-2xl font-medium text-zinc-200 leading-snug">
              AI Engineer Specializing in LLMs, Machine Learning &amp; Automation
            </h2>

            <p className="mt-5 text-base text-zinc-400 leading-relaxed max-w-2xl">
              Results-driven AI Engineer with hands-on experience in building LLM applications, intelligent chatbots, predictive models, and automation systems that reduce costs and improve efficiency.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="px-6 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-blue-700 rounded-md transition-colors duration-200"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 text-sm font-medium text-white bg-[#121214] hover:bg-zinc-900 border border-[#26262A] hover:border-zinc-500 rounded-md transition-colors duration-200"
              >
                Contact Me
              </a>
            
            </div>

            <div className="mt-12 pt-8 border-t border-[#26262A] w-full grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-2xl font-bold text-white">15+</p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider mt-1">
                  Projects Completed
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">9</p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider mt-1">
                  Core AI Specializations
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">2+</p>
                <p className="text-xs text-zinc-400 uppercase tracking-wider mt-1">
                  Years Experience
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[340px]">
              <img
                src={profileImg}
                alt="Hassan Khan - AI Engineer"
                className="w-[340px] h-[420px] rounded-2xl border border-[#26262A] object-cover shadow-2xl"
              />
              <div className="mt-4 bg-[#121214] border border-[#26262A] rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500 uppercase tracking-wider">Name</span>
                  <span className="text-white font-medium">Hassan Khan</span>
                </div>
                <div className="flex items-center justify-between text-xs border-t border-[#26262A] pt-2">
                  <span className="text-zinc-500 uppercase tracking-wider">Role</span>
                  <span className="text-white font-medium">AI Engineer</span>
                </div>
               
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;