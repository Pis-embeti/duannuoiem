import type { TeamMember } from "@/lib/types";

interface AboutSectionProps {
  members: TeamMember[];
}

export function AboutSection({ members }: AboutSectionProps) {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-header" data-reveal="">
          <span className="section-index">03 — ABOUT</span>
          <h2 className="section-heading">ABOUT US</h2>
        </div>

        <div className="member-list">
          {members.map((member, index) => (
            <article
              key={member.id}
              className="grid-12 member-row"
              data-reveal=""
              style={{
                transitionDelay: `${index * 90}ms`,
              }}
            >
              <div className="member-photo-col">
                <div className="image-frame member-photo-frame" data-parallax="">
                  {member.photoUrl ? (
                    <img src={member.photoUrl} alt={member.name} />
                  ) : (
                    <span className="image-placeholder-label">
                      {member.photoLabel}
                    </span>
                  )}
                </div>
              </div>

              <div className="member-info-col">
                <span className="member-index">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(members.length).padStart(2, "0")}
                </span>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <p className="member-description">{member.description}</p>
                <div className="member-skills-block">
                  <span className="member-skills-label">
                    SKILLS / RESPONSIBILITY
                  </span>
                  <p className="member-skills-value">{member.skills}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
