import Image from "next/image";
import Link from "next/link";
import type { PortfolioItem } from "@/data/portfolio";

interface ProjectGridProps {
  items: PortfolioItem[];
}

export function ProjectGrid({ items }: ProjectGridProps) {
  return (
    <section className="project-covers">
      {items.map((item, idx) => (
        <Link
          key={item.slug}
          href={`/${item.slug}`}
          className="project-cover"
        >
          <div className="cover-content-container">
            <div className="cover-image-wrap">
              <div className="cover-image">
                <div className="cover">
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    fill
                    priority={idx < 4}
                    className="object-cover"
                    style={{
                      objectPosition: item.coverObjectPosition || "center center",
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="details-wrap">
              <div className="details">
                <div className="details-inner">
                  <div className="title">{item.shortTitle}</div>
                  <div className="date">{item.date}</div>
                </div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}
