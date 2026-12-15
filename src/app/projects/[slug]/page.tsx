import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollAnimator } from "@/components/ScrollAnimator";
import { getSiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const project = content.projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: content.project.projectName };
  }

  return {
    title: `${project.title} — ${content.project.projectName}`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const content = await getSiteContent();

  const currentIndex = content.projects.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const project = content.projects[currentIndex];
  const total = content.projects.length;
  const prevProject =
    total > 1 ? content.projects[(currentIndex - 1 + total) % total] : null;
  const nextProject =
    total > 1 ? content.projects[(currentIndex + 1) % total] : null;

  const indexLabel = `${String(currentIndex + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`;

  return (
    <>
      <ScrollAnimator />
      <Navbar projectName={content.project.projectName} />

      <main className="detail-main">
        <article className="detail-section">
          <div className="container">
            <div className="detail-topbar">
              <Link href="/#project" className="detail-back-link">
                <span aria-hidden="true">←</span>
                <span>BACK TO PROJECTS</span>
              </Link>
              <span className="project-counter">PROJECT {indexLabel}</span>
            </div>

            <header className="detail-header">
              <span className="section-index">{project.category}</span>
              <h1 className="detail-title">{project.title}</h1>
              {project.subtitle ? (
                <p className="detail-subtitle">{project.subtitle}</p>
              ) : null}

              <dl className="detail-meta-grid">
                <div className="detail-meta-cell">
                  <dt className="project-meta-label">YEAR</dt>
                  <dd className="detail-meta-text">{project.year}</dd>
                </div>
                <div className="detail-meta-cell">
                  <dt className="project-meta-label">CATEGORY</dt>
                  <dd className="detail-meta-text">{project.category}</dd>
                </div>
                <div className="detail-meta-cell">
                  <dt className="project-meta-label">TEAM / AUTHOR</dt>
                  <dd className="detail-meta-text">{project.teamAuthor}</dd>
                </div>
                <div className="detail-meta-cell">
                  <dt className="project-meta-label">STATUS</dt>
                  <dd className="detail-meta-text">Active Showcase</dd>
                </div>
              </dl>
            </header>

            <div
              className="image-frame detail-hero-frame"
              data-reveal=""
              data-parallax=""
            >
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  style={{
                    objectPosition: project.imagePosition ?? "center center",
                  }}
                />
              ) : (
                <span className="image-placeholder-label">[PROJECT IMAGE]</span>
              )}
            </div>

            <div className="grid-12 detail-body">
              <aside className="detail-sidebar" data-reveal="">
                {project.highlights.length > 0 ? (
                  <div className="detail-sidebar-block">
                    <span className="detail-block-label">KEY HIGHLIGHTS</span>
                    <dl className="detail-highlights">
                      {project.highlights.map((item) => (
                        <div key={item.label} className="detail-highlight-row">
                          <dt className="detail-highlight-label">
                            {item.label}
                          </dt>
                          <dd className="detail-highlight-value">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ) : null}

                {project.deliverables.length > 0 ? (
                  <div className="detail-sidebar-block">
                    <span className="detail-block-label">DELIVERABLES</span>
                    <ul className="detail-deliverables">
                      {project.deliverables.map((item) => (
                        <li key={item} className="detail-deliverable-item">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="detail-cta-wrap">
                  <Link href="/#contact" className="btn-primary">
                    <span>LIÊN HỆ HỢP TÁC</span>
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </aside>

              <div className="detail-narrative">
                <section className="detail-story-block" data-reveal="">
                  <span className="section-index">01 — OVERVIEW</span>
                  <h2 className="detail-story-heading">Tổng quan dự án</h2>
                  <p className="detail-story-text">{project.overview}</p>
                </section>

                {project.challenge ? (
                  <section className="detail-story-block" data-reveal="">
                    <span className="section-index">02 — CHALLENGE</span>
                    <h2 className="detail-story-heading">Bài toán đặt ra</h2>
                    <p className="detail-story-text">{project.challenge}</p>
                  </section>
                ) : null}

                {project.solution ? (
                  <section className="detail-story-block" data-reveal="">
                    <span className="section-index">03 — SOLUTION</span>
                    <h2 className="detail-story-heading">Giải pháp thực hiện</h2>
                    <p className="detail-story-text">{project.solution}</p>
                  </section>
                ) : null}
              </div>
            </div>
          </div>
        </article>

        {prevProject || nextProject ? (
          <section className="detail-next-strip" aria-label="Other projects">
            <div className="container">
              <div className="detail-next-grid">
                {prevProject ? (
                  <Link
                    href={`/projects/${prevProject.slug}`}
                    className="detail-nav-card"
                  >
                    <span className="detail-nav-kicker">← PREVIOUS PROJECT</span>
                    <span className="detail-nav-title">{prevProject.title}</span>
                  </Link>
                ) : (
                  <div />
                )}

                {nextProject ? (
                  <Link
                    href={`/projects/${nextProject.slug}`}
                    className="detail-nav-card detail-nav-card-right"
                  >
                    <span className="detail-nav-kicker">NEXT PROJECT →</span>
                    <span className="detail-nav-title">{nextProject.title}</span>
                  </Link>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <Footer projectName={content.project.projectName} />
    </>
  );
}
