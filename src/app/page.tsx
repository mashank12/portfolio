import { Header } from "@/components/Header";
import { Masthead } from "@/components/Masthead";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Footer } from "@/components/Footer";
import { getItemsByCategory } from "@/data/portfolio";

export default function HomePage() {
  const items = getItemsByCategory("all");

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Masthead
        title="Hi, I'm Mariia Velykodna!"
        subtitle="Scroll down to see my work..."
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
