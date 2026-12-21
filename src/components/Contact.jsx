import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    emailAddress: "",
    companyName: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" ,
    "Accept":"application/json"},
      body: JSON.stringify({
        access_key: "e44a1ce6-2582-4bc4-9fd3-4f162788c7bc",
        name: formData.fullName,
        email: formData.emailAddress,
        company: formData.companyName,
        message: formData.message,
      }),
    });
  
    if (res.ok) {
      alert("Message sent successfully.");
      setFormData({ fullName: '', emailAddress: '', companyName: '', message: '' });
    } else {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <footer id="contact" className="w-full pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mb-12">
         
          <h2 className="mt-2 text-3xl font-bold text-white tracking-tight">
            Contact
          </h2>
         
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#26262A]">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#121214] border border-[#26262A] rounded-xl p-5">
              <p className="text-xs uppercase tracking-wider text-zinc-500">
                Email
              </p>
              <a
                href="mailto:mhassank799@gmail.com"
                className="text-sm font-medium text-white hover:text-[#2563EB] transition-colors mt-1 block"
              >
                mhassank799@gmail.com
              </a>
            </div>

            <div className="bg-[#121214] border border-[#26262A] rounded-xl p-5">
              <p className="text-xs uppercase tracking-wider text-zinc-500">
                LinkedIn
              </p>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-white hover:text-[#2563EB] transition-colors mt-1 block"
              >
                linkedin.com/in/Hassan-Khan
              </a>
            </div>

            <div className="bg-[#121214] border border-[#26262A] rounded-xl p-5">
              <p className="text-xs uppercase tracking-wider text-zinc-500">
                GitHub
              </p>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-white hover:text-[#2563EB] transition-colors mt-1 block"
              >
                github.com/Hassan-Khan
              </a>
            </div>

            <div className="bg-[#121214] border border-[#26262A] rounded-xl p-5">
              <p className="text-xs uppercase tracking-wider text-zinc-500">
                Location
              </p>
              <p className="text-sm font-medium text-white mt-1">
               Khyber Pakhtunkhwa, Pakistan
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#121214] border border-[#26262A] rounded-xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full bg-[#0A0A0B] border border-[#26262A] focus:border-[#2563EB] rounded-md px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="emailAddress"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="emailAddress"
                    name="emailAddress"
                    type="email"
                    required
                    value={formData.emailAddress}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full bg-[#0A0A0B] border border-[#26262A] focus:border-[#2563EB] rounded-md px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="companyName"
                  className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Company Name
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Enter your organization name"
                  className="w-full bg-[#0A0A0B] border border-[#26262A] focus:border-[#2563EB] rounded-md px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe the role, project scope, or inquiry"
                  className="w-full bg-[#0A0A0B] border border-[#26262A] focus:border-[#2563EB] rounded-md px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-blue-700 rounded-md transition-colors duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>Hassan Khan.</p>
          <p>AI Engineer | Large Language Models | Machine Learning | Python</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;