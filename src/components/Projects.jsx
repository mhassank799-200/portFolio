import React from "react";
import { projects } from "../data/portfolio";

const Projects = () => {
  return (
    <section id="projects" className="w-full py-20 border-b border-[#26262A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-12">
         
          <h2 className="mt-2 text-3xl font-bold text-white tracking-tight">
          Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="bg-[#121214] border border-[#26262A] hover:border-zinc-700 rounded-xl p-6 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-medium text-[#2563EB] bg-[#0A0A0B] border border-[#26262A] px-2.5 py-1 rounded">
                    {project.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="text-xs text-zinc-300 bg-[#0A0A0B] border border-[#26262A] px-2.5 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#26262A] flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-zinc-500">
                  Outcome
                </span>
                <span className="text-xs font-semibold text-white">
                  {project.result}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;