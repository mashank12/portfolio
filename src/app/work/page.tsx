import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Masthead } from "@/components/Masthead";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Footer } from "@/components/Footer";
import { getItemsByCategory } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Mariia Velykodna - projects",
};

export default function WorkPage() {
  const items = getItemsByCategory("projects");

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Masthead
        title="PROJECTS"
        subtitle="Here you can scroll through my UI/UX case studies and product design projects..."
      />
      <div className="w-full relative">
        <div className="w-full mx-auto">
          <div className="site-content">
            <main>
              <ProjectGrid items={items} />
              <Footer />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
