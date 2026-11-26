import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Mariia Velykodna - ABOUT ME",
};

export default function AboutMePage() {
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
                    <h1 className="title">ABOUT ME</h1>
                  </header>

                  <div className="clear-both">
                    {/* Portrait Image matching Katarina's 31% width centered module */}
                    <div className="mx-auto pb-[21px] w-[75%] sm:w-[45%] md:w-[31%] clear-both">
                      <div className="bg-black/[0.03]">
                        <Image
                          src="/images/mariia.png"
                          alt="Mariia Velykodna"
                          width={1028}
                          height={1068}
                          priority
                          className="block mx-auto w-full aspect-[1/1.038] object-cover object-center"
                        />
                      </div>
                    </div>

                    {/* Bio Section */}
                    <div className="mx-auto max-w-[800px] w-full pt-[7px] pb-[20px] px-[5%] md:px-0 text-center">
                      <div className="text-[#1c1c1c] text-[20px] font-bold leading-[25px] py-[20px]">
                        Mariia Velykodna
                      </div>
                      <div className="text-[#1c1c1c] text-[18px] font-normal leading-[26px] py-[10px]">
                        &ldquo;I am a 3D artist and UI/UX designer with a strong
                        foundation in user-centered visual design. Experienced
                        in translating complex ideas into high-fidelity 3D
                        assets, interactive environments, and intuitive digital
                        interfaces. I believe that good design simplifies
                        complex ideas and creates memorable experiences.&rdquo;
                      </div>
                    </div>

                    {/* Skills Section */}
                    <div className="mx-auto max-w-[800px] w-full pt-[10px] pb-[24px] px-[5%] md:px-0 text-center">
                      <div className="text-[#1c1c1c] text-[20px] font-bold leading-[25px] py-[16px]">
                        Skills
                      </div>
                      <div className="text-[#1c1c1c] text-[18px] font-normal leading-[28px]">
                        3D Modeling, Sculpting &amp; Texturing (Autodesk Maya,
                        ZBrush, Blender, Substance)
                      </div>
                      <div className="text-[#1c1c1c] text-[18px] font-normal leading-[28px]">
                        UX/UI Design &amp; Interactive Prototyping (Figma)
                      </div>
                      <div className="text-[#1c1c1c] text-[18px] font-normal leading-[28px]">
                        2D Digital Illustration &amp; Visual Design (Photoshop,
                        Illustrator, Krita)
                      </div>
                    </div>

                    {/* Education Section */}
                    <div className="mx-auto max-w-[800px] w-full pt-0 pb-[20px] px-[5%] md:px-0 text-center">
                      <div className="text-[#1c1c1c] text-[20px] font-bold leading-[25px] py-[16px]">
                        Education
                      </div>
                      <div className="text-[#1c1c1c] text-[18px] font-normal leading-[28px]">
                        Animation and Visual Effects (B.A.)
                      </div>
                      <div className="text-[#1c1c1c] text-[18px] font-normal leading-[28px]">
                        User-Centered Visual Design &amp; 3D Computer Graphics
                      </div>
                    </div>

                    {/* Social Icons matching Katarina's exact SVG icons & hover rules */}
                    <div className="text-center">
                      <ul className="inline-block m-0 p-0">
                        <li className="inline-block pt-[40px] pb-[15px] px-[12px]">
                          <a
                            href="https://www.linkedin.com/in/mariia-velykodna-aab743350"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="block group"
                          >
                            <svg
                              viewBox="0 0 30 24"
                              className="w-[38px] h-[38px] fill-black group-hover:fill-[#022A55] group-hover:opacity-70 transition-opacity"
                            >
                              <path d="M19.6,19v-5.8c0-1.4-0.5-2.4-1.7-2.4c-1,0-1.5,0.7-1.8,1.3C16,12.3,16,12.6,16,13v6h-3.4c0,0,0.1-9.8,0-10.8H16v1.5c0,0,0,0,0,0h0v0C16.4,9,17.2,7.9,19,7.9c2.3,0,4,1.5,4,4.9V19H19.6z M8.9,6.7L8.9,6.7C7.7,6.7,7,5.9,7,4.9C7,3.8,7.8,3,8.9,3s1.9,0.8,1.9,1.9C10.9,5.9,10.1,6.7,8.9,6.7z M10.6,19H7.2V8.2h3.4V19z" />
                            </svg>
                          </a>
                        </li>
                        <li className="inline-block pt-[40px] pb-[15px] px-[12px]">
                          <a
                            href="https://mariiavelykodna.artstation.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="ArtStation"
                            className="block group"
                          >
                            <svg
                              viewBox="0 0 30 24"
                              className="w-[38px] h-[38px] fill-black group-hover:fill-[#022A55] group-hover:opacity-70 transition-opacity"
                            >
                              <path d="M7.5,16.1l1.4,2.4c0.3,0.5,0.8,0.8,1.4,0.8h8.7l-1.8-3.2H7.5z M22.5,16.1c0-0.3-0.1-0.6-0.3-0.9l-5.3-9.2c-0.3-0.5-0.8-0.8-1.4-0.8h-2.8l8.1,14l1.3-2.2C22.4,16.7,22.5,16.4,22.5,16.1z M15.6,13.6l-3.7-6.4l-3.7,6.4H15.6z" />
                            </svg>
                          </a>
                        </li>
                        <li className="inline-block pt-[40px] pb-[15px] px-[12px]">
                          <a
                            href="mailto:mariavelikodna2006@gmail.com"
                            aria-label="Email"
                            className="block group"
                          >
                            <svg
                              viewBox="0 0 30 24"
                              className="w-[38px] h-[38px] fill-black group-hover:fill-[#022A55] group-hover:opacity-70 transition-opacity"
                            >
                              <path d="M15,13L7.1,7.1c0-0.5,0.4-1,1-1h13.8c0.5,0,1,0.4,1,1L15,13z M15,14.8l7.9-5.9v8.1c0,0.5-0.4,1-1,1H8.1c-0.5,0-1-0.4-1-1 V8.8L15,14.8z" />
                            </svg>
                          </a>
                        </li>
                      </ul>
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
