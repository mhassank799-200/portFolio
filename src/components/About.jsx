import React from "react";

const About = () => {
  const keyStrengths = [
    "End-to-End Large Language Model & RAG Architecture",
    "Production Machine Learning & Predictive Modeling",
    "Enterprise Conversational AI & Chatbot Engineering",
    "Natural Language Processing & Semantic Search",
    "Python Software Engineering & Workflow Automation",
    "Structured Prompt Engineering & Model Evaluation"
  ];

  return (
    <section id="about" className="w-full py-20 border-b border-[#26262A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-10">
         
          <h2 className="mt-2 text-3xl font-bold text-white tracking-tight">
            About
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 text-zinc-400 text-base leading-relaxed">
            <p>
              I am an AI Engineer focused on designing, developing, and deploying practical artificial intelligence systems that solve measurable business problems. My work bridges modern machine learning research and production software engineering, enabling organizations to automate complex workflows, extract actionable insights from data, and deliver intelligent user experiences.
            </p>
            <p>
              With deep specialization in Python, Large Language Models, Retrieval-Augmented Generation, and predictive analytics, I build reliable systems engineered for accuracy, maintainability, and operational impact. Based in Kabbal, Khyber Pakhtunkhwa, Pakistan, I collaborate effectively with global teams across both remote and on-site engineering environments.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#121214] border border-[#26262A] rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 pb-3 border-b border-[#26262A]">
              Key Strengths
            </h3>
            <ul className="space-y-3">
              {keyStrengths.map((strength, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;