import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Masthead } from "@/components/Masthead";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Footer } from "@/components/Footer";
import { getItemsByCategory } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Mariia Velykodna - artwork",
};

export default function ArtworkPage() {
  const items = getItemsByCategory("artwork");

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Masthead
        title="ARTWORK"
        subtitle="Here you can scroll through my 3D character studies, environments, and digital sculptures..."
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
