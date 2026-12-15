"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ProjectItem } from "@/lib/types";

interface ProjectSectionProps {
  projects: ProjectItem[];
}

const AUTO_SLIDE_MS = 10000;

export function ProjectSection({ projects }: ProjectSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = projects.length;

  useEffect(() => {
    if (total <= 1) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, total]);

  if (total === 0) {
    return null;
  }

  const current = projects[activeIndex] ?? projects[0];

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % total);
  }

  const counterText = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`;

  return (
    <section id="project" className="section project-section">
      {total > 1 ? (
        <>
          <button
            type="button"
            className="project-side-arrow project-side-arrow-left"
            onClick={handlePrev}
            aria-label="Previous project"
          >
            ←
          </button>
          <button
            type="button"
            className="project-side-arrow project-side-arrow-right"
            onClick={handleNext}
            aria-label="Next project"
          >
            →
          </button>
        </>
      ) : null}

      <div className="container" data-reveal="">
        <div className="project-topbar">
          <span className="section-index">02 — PROJECT</span>
          {total > 1 ? (
            <div className="project-counter-wrap">
              <span className="project-counter">{counterText}</span>
              <div className="project-progress-track" aria-hidden="true">
                <div key={activeIndex} className="project-progress-fill" />
              </div>
            </div>
          ) : null}
        </div>

        <div key={current.id} className="grid-12 project-stage">
          <div className="project-image-col">
            <Link
              href={`/projects/${current.slug}`}
              className="image-frame project-image-frame"
              data-parallax=""
              aria-label={`Xem chi tiết ${current.title}`}
            >
              {current.imageUrl ? (
                <img
                  src={current.imageUrl}
                  alt={current.title}
                  style={{
                    objectPosition: current.imagePosition ?? "center center",
                  }}
                />
              ) : (
                <span className="image-placeholder-label">[PROJECT IMAGE]</span>
              )}
            </Link>
          </div>

          <div className="project-info-col">
            <div>
              <h2 className="project-title">{current.title}</h2>
              <p className="project-description">{current.description}</p>

              <dl className="project-meta">
                <div className="project-meta-row">
                  <dt className="project-meta-label">YEAR</dt>
                  <dd className="project-meta-value">{current.year}</dd>
                </div>
                <div className="project-meta-row">
                  <dt className="project-meta-label">CATEGORY</dt>
                  <dd className="project-meta-value">{current.category}</dd>
                </div>
                <div className="project-meta-row">
                  <dt className="project-meta-label">TEAM / AUTHOR</dt>
                  <dd className="project-meta-value">{current.teamAuthor}</dd>
                </div>
              </dl>
            </div>

            <div className="project-footer-actions">
              <Link href={`/projects/${current.slug}`} className="btn-outline">
                <span>VIEW PROJECT</span>
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
