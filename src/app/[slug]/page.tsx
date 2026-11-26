import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ProjectSlides } from "@/components/ProjectSlides";
import {
  portfolioItems,
  getItemBySlug,
  getRelatedItems,
} from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item) {
    return { title: "Mariia Velykodna" };
  }
  return {
    title: `Mariia Velykodna - ${item.shortTitle}`,
    description: item.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const item = getItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const related = getRelatedItems(item.slug, 4);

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
                    <h1 className="title">{item.title}</h1>
                    <p className="description">{item.description}</p>
                    {item.externalLink && (
                      <div className="text-center pt-4">
                        <a
                          href={item.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-[13px] font-semibold uppercase tracking-wider text-[#282828] border border-[#282828] px-6 py-2.5 hover:bg-[#282828] hover:text-white transition-colors"
                        >
                          {item.externalLinkLabel || "View Project"}
                        </a>
                      </div>
                    )}
                  </header>

                  <div className="clear-both">
                    <ProjectSlides slides={item.slides} />
                  </div>
                </section>

                <section className="other-projects">
                  <div className="w-full block">
                    <div className="w-full text-left">
                      <h3 className="other-projects-title">
                        You may also like
                      </h3>
                    </div>
                  </div>
                  <ProjectGrid items={related} />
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
