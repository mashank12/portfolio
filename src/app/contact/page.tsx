"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:mariavelikodna2006@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="w-full relative">
        <div className="w-full mx-auto">
          <div className="site-content">
            <main>
              <div className="page-container">
                <section className="w-full">
                  <header className="page-header">
                    <h1 className="title">Contact</h1>
                  </header>

                  <div className="clear-both px-[5%] md:px-0">
                    <div className="mx-auto max-w-[500px] w-full pt-[10px] pb-[40px]">
                      {submitted ? (
                        <div className="text-center text-[#1c1c1c] text-[18px] py-12">
                          Thank you!
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit} className="w-full">
                          <div className="mb-[26px]">
                            <label
                              htmlFor="name"
                              className="block text-[#1c1c1c] text-[13px] font-bold leading-[18px] mb-[10px] text-left"
                            >
                              Name *
                            </label>
                            <input
                              id="name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Your Name..."
                              className="w-full h-[42px] px-[10px] text-[14px] text-[#333] bg-white border border-[#ccc] rounded-[3px] outline-none focus:border-[#282828] placeholder:text-[#aaa]"
                            />
                          </div>

                          <div className="mb-[26px]">
                            <label
                              htmlFor="email"
                              className="block text-[#1c1c1c] text-[13px] font-bold leading-[18px] mb-[10px] text-left"
                            >
                              Email Address *
                            </label>
                            <input
                              id="email"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="Your Email Address..."
                              className="w-full h-[42px] px-[10px] text-[14px] text-[#333] bg-white border border-[#ccc] rounded-[3px] outline-none focus:border-[#282828] placeholder:text-[#aaa]"
                            />
                          </div>

                          <div className="mb-[26px]">
                            <label
                              htmlFor="message"
                              className="block text-[#1c1c1c] text-[13px] font-bold leading-[18px] mb-[10px] text-left"
                            >
                              Message *
                            </label>
                            <textarea
                              id="message"
                              required
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              placeholder="Your Message..."
                              className="w-full h-[132px] p-[13px_10px] text-[14px] text-[#333] bg-white border border-[#ccc] rounded-[3px] outline-none focus:border-[#282828] placeholder:text-[#aaa] resize-y"
                            />
                          </div>

                          <div className="text-left">
                            <button
                              type="submit"
                              className="inline-block bg-[#1c1c1c] text-white text-[14px] font-semibold leading-[40px] h-[40px] px-[28px] border border-[#1c1c1c] rounded-[3px] cursor-pointer hover:bg-[#333] transition-colors"
                            >
                              Submit
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                </section>
                <BackToTop />
              </div>
              <Footer />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
