import { getPool } from "./db";
import { PLACEHOLDER_CONTENT } from "./placeholders";
import type {
  ProjectHighlight,
  ProjectItem,
  SiteContent,
  TeamMember,
} from "./types";

function mapProjectRow(
  row: Record<string, unknown>,
  fallback?: ProjectItem
): ProjectItem {
  const highlights = Array.isArray(row.highlights)
    ? (row.highlights as ProjectHighlight[])
    : (fallback?.highlights ?? []);
  const deliverables = Array.isArray(row.deliverables)
    ? (row.deliverables as string[])
    : (fallback?.deliverables ?? []);

  return {
    id: Number(row.id),
    slug: row.slug ? String(row.slug) : (fallback?.slug ?? `project-${row.id}`),
    sortOrder: Number(row.sort_order),
    imageUrl: row.image_url ? String(row.image_url) : null,
    imagePosition: row.image_position
      ? String(row.image_position)
      : (fallback?.imagePosition ?? "center center"),
    title: String(row.title),
    subtitle: row.subtitle ? String(row.subtitle) : (fallback?.subtitle ?? ""),
    description: String(row.description),
    overview: row.overview
      ? String(row.overview)
      : (fallback?.overview ?? String(row.description)),
    challenge: row.challenge
      ? String(row.challenge)
      : (fallback?.challenge ?? ""),
    solution: row.solution ? String(row.solution) : (fallback?.solution ?? ""),
    highlights,
    deliverables,
    year: String(row.year),
    category: String(row.category),
    teamAuthor: String(row.team_author),
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  const pool = getPool();
  if (!pool) {
    return PLACEHOLDER_CONTENT;
  }

  try {
    const [projectRes, projectsRes, membersRes, contactRes] = await Promise.all([
      pool.query("SELECT * FROM site_project WHERE id = 1 LIMIT 1"),
      pool
        .query("SELECT * FROM projects ORDER BY sort_order ASC")
        .catch(() => ({ rows: [] })),
      pool.query("SELECT * FROM team_members ORDER BY sort_order ASC LIMIT 3"),
      pool.query("SELECT * FROM contact_info WHERE id = 1 LIMIT 1"),
    ]);

    const p = projectRes.rows[0];
    const c = contactRes.rows[0];

    const project = p
      ? {
          id: Number(p.id),
          projectName: String(p.project_name),
          heroImageUrl: p.hero_image_url ? String(p.hero_image_url) : null,
          heroDescription: String(p.hero_description),
          projectImageUrl: p.project_image_url
            ? String(p.project_image_url)
            : null,
          projectTitle: String(p.project_title),
          projectDescription: String(p.project_description),
          year: String(p.year),
          category: String(p.category),
          teamAuthor: String(p.team_author),
        }
      : PLACEHOLDER_CONTENT.project;

    const projects: ProjectItem[] =
      projectsRes.rows.length > 0
        ? projectsRes.rows.map((row, idx) =>
            mapProjectRow(
              row as Record<string, unknown>,
              PLACEHOLDER_CONTENT.projects[idx]
            )
          )
        : PLACEHOLDER_CONTENT.projects;

    const members: TeamMember[] =
      membersRes.rows.length > 0
        ? membersRes.rows.map((row) => ({
            id: Number(row.id),
            sortOrder: Number(row.sort_order),
            photoLabel: String(row.photo_label),
            photoUrl: row.photo_url ? String(row.photo_url) : null,
            name: String(row.name),
            role: String(row.role),
            description: String(row.description),
            skills: String(row.skills),
          }))
        : PLACEHOLDER_CONTENT.members;

    const contact = c
      ? {
          id: Number(c.id),
          description: String(c.description),
          email: String(c.email),
          phone: String(c.phone),
          location: String(c.location),
        }
      : PLACEHOLDER_CONTENT.contact;

    return {
      project,
      projects,
      members,
      contact,
      source: "postgresql",
    };
  } catch {
    return PLACEHOLDER_CONTENT;
  }
}
