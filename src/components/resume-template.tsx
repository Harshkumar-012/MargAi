
import type { CSSProperties } from "react";

export interface ResumeContent {
  name: string;
  title?: string;
  location?: string;
  email?: string;
  phone?: string;
  github?: string;
  linkedin?: string;
  summary?: string;

  education?: {
    institution: string;
    degree: string;
    location?: string;
    date?: string;
    details?: string[];
  }[];

  experience?: {
    company: string;
    role: string;
    date?: string;
    bullets: string[];
  }[];

  projects?: {
    name: string;
    description?: string;
    bullets?: string[];
  }[];

  certifications?: string[];
  achievements?: string[];

  technicalSkills?: {
    category: string;
    skills: string[];
  }[];
}

interface ResumeTemplateProps {
  resume: ResumeContent;
}

const sectionStyle: CSSProperties = {
  marginTop: "18px",
};

const headingStyle: CSSProperties = {
  fontSize: "14px",
  fontWeight: 700,
  borderBottom: "1px solid #222",
  paddingBottom: "4px",
  marginBottom: "8px",
  letterSpacing: "0.5px",
};

export default function ResumeTemplate({
  resume,
}: ResumeTemplateProps) {
  const contact = [
    resume.location,
    resume.email,
    resume.phone,
    resume.github,
    resume.linkedin,
  ].filter(Boolean);

  return (
    <div
      id="resume-template"
      style={{
        background: "#ffffff",
        color: "#111111",
        width: "100%",
        maxWidth: "800px",
        margin: "0 auto",
        padding: "40px 48px",
        fontFamily: "Arial, sans-serif",
        fontSize: "12px",
        lineHeight: 1.5,
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <header style={{ textAlign: "center" }}>
        <h1
          style={{
            fontSize: "26px",
            fontWeight: 700,
            margin: 0,
            textTransform: "uppercase",
          }}
        >
          {resume.name}
        </h1>

        {resume.title && (
          <p style={{ margin: "4px 0", fontSize: "14px" }}>
            {resume.title}
          </p>
        )}

        {contact.length > 0 && (
          <p style={{ margin: "6px 0", fontSize: "10px" }}>
            {contact.join(" | ")}
          </p>
        )}
      </header>

      {/* Summary */}
      {resume.summary && (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>PROFESSIONAL SUMMARY</h2>
          <p style={{ margin: 0 }}>{resume.summary}</p>
        </section>
      )}

      {/* Education */}
      {!!resume.education?.length && (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>EDUCATION</h2>

          {resume.education.map((item, index) => (
            <div key={index} style={{ marginBottom: "9px" }}>
              <strong>{item.institution}</strong>
              {item.location && <span> — {item.location}</span>}
              {item.date && (
                <span style={{ float: "right" }}>{item.date}</span>
              )}
              <div>{item.degree}</div>

              {item.details?.map((detail, i) => (
                <div key={i}>• {detail}</div>
              ))}
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {!!resume.experience?.length && (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>EXPERIENCE</h2>

          {resume.experience.map((item, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
              <strong>{item.company}</strong>
              {item.date && (
                <span style={{ float: "right" }}>{item.date}</span>
              )}
              <div>
                <em>{item.role}</em>
              </div>

              {item.bullets.map((bullet, i) => (
                <div key={i}>• {bullet}</div>
              ))}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {!!resume.projects?.length && (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>PROJECTS</h2>

          {resume.projects.map((item, index) => (
            <div key={index} style={{ marginBottom: "9px" }}>
              <strong>{item.name}</strong>

              {item.description && <p style={{ margin: "2px 0" }}>
                {item.description}
              </p>}

              {item.bullets?.map((bullet, i) => (
                <div key={i}>• {bullet}</div>
              ))}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {!!resume.certifications?.length && (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>CERTIFICATIONS</h2>
          {resume.certifications.map((item, index) => (
            <div key={index}>• {item}</div>
          ))}
        </section>
      )}

      {/* Achievements */}
      {!!resume.achievements?.length && (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>ACHIEVEMENTS</h2>
          {resume.achievements.map((item, index) => (
            <div key={index}>• {item}</div>
          ))}
        </section>
      )}

      {/* Technical Skills */}
      {!!resume.technicalSkills?.length && (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>TECHNICAL SKILLS</h2>

          {resume.technicalSkills.map((item, index) => (
            <p key={index} style={{ margin: "3px 0" }}>
              <strong>{item.category}: </strong>
              {item.skills.join(", ")}
            </p>
          ))}
        </section>
      )}
    </div>
  );
}
