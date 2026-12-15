import type { ProjectContent } from "@/lib/types";

interface HomeSectionProps {
  project: ProjectContent;
}

export function HomeSection({ project }: HomeSectionProps) {
  const marqueeItems = [0, 1, 2, 3];

  return (
    <section id="home" className="hero-section">
      <div className="hero-media">
        {project.heroImageUrl ? (
          <img src={project.heroImageUrl} alt={project.projectName} />
        ) : (
          <span className="image-placeholder-label">[HERO IMAGE]</span>
        )}
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="hero-center">
        <h1 className="sr-only">{project.projectName}</h1>
        <div className="hero-marquee" aria-hidden="true">
          <div className="hero-marquee-track">
            <div className="hero-marquee-group">
              {marqueeItems.map((idx) => (
                <span key={`a-${idx}`} className="hero-center-title">
                  {project.projectName}
                </span>
              ))}
            </div>
            <div className="hero-marquee-group">
              {marqueeItems.map((idx) => (
                <span key={`b-${idx}`} className="hero-center-title">
                  {project.projectName}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container hero-overlay">
        <div className="grid-12 hero-content">
          <div className="hero-title-col">
            <p className="hero-description">{project.heroDescription}</p>
          </div>

          <div className="hero-action-col">
            <a href="#project" className="btn-hero">
              <span>VIEW PROJECT</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a href="#project" className="scroll-indicator">
              <span>SCROLL</span>
              <span className="scroll-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
