
import { social } from "@/resources";

export const metadata = {
  title: "Mansi Somani | Solution Engineering",
  description:
    "Customer discovery, technical demonstrations, solution design and business-focused technology solutions.",
};

const colors = {
  ivory: "#F7F5EF",
  sage: "#DCE7D8",
  green: "#527565",
  forest: "#34483F",
  white: "#FFFFFF",
  muted: "#65736B",
  border: "#D5DED3",
};

const experiences = [
  {
    company: "Salesforce",
    role: "Software Engineer",
    dates: "Jan 2022 – May 2023",
    points: [
      "Co-owned the revamp of a log-based metrics framework supporting KPI tracking and performance analysis across 30+ engineering teams.",
      "Partnered with product managers and engineering teams to understand stakeholder needs and translate requirements into framework enhancements.",
      "Delivered recurring technical demonstrations to engineering leadership, product managers and engineers to communicate solution capabilities and drive adoption.",
      "Provided technical guidance and troubleshooting support using Splunk and internal support channels.",
    ],
  },
  {
    company: "Intuit",
    role: "Software Engineer",
    dates: "Feb 2021 – Dec 2021",
    points: [
      "Conducted recurring discovery and feedback sessions with QuickBooks Payroll SMB customers, translating customer needs into product improvements for a platform serving 1.4M+ businesses.",
      "Designed and delivered a Qualtrics-based feedback solution, increasing customer engagement by 25%.",
      "Supported customer-impacting payroll issues and collaborated with cross-functional teams to drive resolution.",
      "Delivered an automated testing solution using Selenium and Docker, reducing manual validation effort by 30%.",
    ],
  },
  {
    company: "Intuit",
    role: "Software Engineer Intern",
    dates: "May 2020 – Aug 2020",
    points: [
      "Developed an internal search solution enabling engineers and service care agents to retrieve customer information in under 2 minutes, down from over 2 hours.",
    ],
  },
  {
    company: "Teradata",
    role: "Software Engineer Intern",
    dates: "May 2019 – Dec 2019",
    points: [
      "Delivered a Kubernetes troubleshooting proof of concept, reducing diagnosis time by 50%.",
      "Trained 20+ support engineers to drive solution adoption.",
    ],
  },
  {
    company: "GEP Worldwide",
    role: "Software Engineer",
    dates: "Jul 2016 – Jul 2017",
    points: [
      "Contributed to building new features for the Procure-to-Pay module of GEP SMART, an enterprise platform used by 500+ Fortune 500 and Global 2000 organizations.",
    ],
  },
];

const skills = [
  {
    title: "Solution Engineering",
    items: [
      "Customer Discovery",
      "Technical Demos",
      "Solution Design",
      "Workflow Automation",
      "Stakeholder Engagement",
      "Troubleshooting",
      "Observability",
      "API Integrations",
    ],
  },
  {
    title: "Cloud & Infrastructure",
    items: ["AWS", "Azure", "Kubernetes", "Docker", "CI/CD"],
  },
  {
    title: "Programming Languages",
    items: ["Java", "Python", "JavaScript", "R"],
  },
  {
    title: "APIs & Frameworks",
    items: ["REST APIs", "JSON", "Spring", "React", "HTML", "CSS"],
  },
  {
    title: "Databases",
    items: ["SQL", "MySQL", "SQL Server"],
  },
  {
    title: "Tools",
    items: [
      "Tableau",
      "Splunk",
      "Selenium",
      "Postman",
      "Git",
      "Perforce",
      "Jira",
      "Confluence",
      "Qualtrics",
    ],
  },
];

export default function Home() {
  const card = {
    background: colors.white,
    border: `1px solid ${colors.border}`,
    borderRadius: "16px",
    padding: "24px",
  };

  const button = {
    display: "inline-block",
    padding: "12px 22px",
    borderRadius: "8px",
    background: colors.green,
    color: colors.white,
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "14px",
  };

  const outlineButton = {
    ...button,
    background: "transparent",
    color: colors.forest,
    border: `1px solid ${colors.green}`,
  };

  const section = {
    padding: "44px 0",
    scrollMarginTop: "100px",
  };

  const eyebrow = {
    color: colors.green,
    fontSize: "12px",
    letterSpacing: "2px",
    fontWeight: 600,
    marginBottom: "10px",
  };

  const heading = {
    fontSize: "clamp(26px, 4vw, 34px)",
    marginBottom: "24px",
    color: colors.forest,
    lineHeight: 1.3,
  };

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
    gap: "16px",
  };

  const links = {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "12px",
    marginTop: "24px",
  };

  const tag = {
    background: colors.sage,
    color: colors.forest,
    borderRadius: "6px",
    padding: "5px 10px",
    fontSize: "13px",
    display: "inline-block",
  };

  return (
    <main
      style={{
        width: "100%",
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "clamp(16px, 4vw, 32px)",
        lineHeight: 1.7,
        color: colors.forest,
        background: colors.ivory,
      }}
    >
      <nav
        aria-label="Portfolio sections"
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          padding: "16px 0",
          fontSize: "14px",
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <a href="#about">About</a>
        <a href="#demos">Demos</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          Resume ↗
        </a>
      </nav>

      <section
        id="about"
        style={{
          ...section,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "40px",
          padding: "56px 0",
        }}
      >
        <div style={{ flex: "1 1 320px", minWidth: 0 }}>
          <p style={eyebrow}>BRIDGING BUSINESS AND TECHNOLOGY</p>

          <h1
            style={{
              fontSize: "clamp(40px, 6vw, 64px)",
              lineHeight: 1.15,
              margin: "16px 0",
            }}
          >
            Mansi Somani
          </h1>

          <h2
            style={{
              fontSize: "22px",
              color: colors.green,
              marginBottom: "20px",
            }}
          >
            Solution Engineering | AI & Automation
          </h2>

          <p style={{ fontSize: "16px" }}>
            Former Software Engineer with 4+ years of experience,
            including Salesforce and Intuit, combining a strong
            technical foundation with hands-on experience in customer
            discovery, technical demonstrations, stakeholder engagement,
            and translating business needs into technical solutions.
          </p>

          <p style={{ marginTop: "16px", color: colors.muted }}>
            Seattle, Washington
          </p>

          <div style={links}>
            <a href="#demos" style={button}>
              Explore My Demos
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={outlineButton}
            >
              View Resume ↗
            </a>
            <a
              href="mailto:mansisomani25@gmail.com"
              style={outlineButton}
            >
              Email Me
            </a>
          </div>
        </div>

        <div
          style={{
            flex: "0 1 250px",
            margin: "0 auto",
            padding: "12px",
            background: colors.sage,
            borderRadius: "24px",
          }}
        >
          <img
            src="/profile.jpeg"
            alt="Mansi Somani"
            width="250"
            height="290"
            style={{
              width: "100%",
              height: "290px",
              objectFit: "cover",
              objectPosition: "center",
              borderRadius: "16px",
              display: "block",
            }}
          />
        </div>
      </section>

      <div
        style={{
          ...grid,
          background: colors.sage,
          borderRadius: "16px",
          padding: "24px",
          textAlign: "center",
        }}
      >
        {[
          ["4+ Years", "Software Engineering Experience"],
          ["30+ Teams", "Salesforce Framework Reach"],
          ["25%", "Increase in Customer Engagement"],
        ].map(([value, label]) => (
          <div key={label}>
            <h3 style={{ fontSize: "30px", color: colors.forest }}>
              {value}
            </h3>
            <p style={{ fontSize: "14px" }}>{label}</p>
          </div>
        ))}
      </div>

      <section id="demos" style={section}>
        <p style={eyebrow}>SOLUTION DEMOS</p>
        <h2 style={heading}>From Business Challenge to Solution</h2>

        <div style={card}>
          <h3 style={{ fontSize: "24px", marginBottom: "8px" }}>
            AI-Powered Maintenance Workflow
          </h3>

          <p style={{ color: colors.muted }}>
            Transforming property management operations with Salesforce
            Agentforce.
          </p>

          <div style={{ ...links, margin: "16px 0 24px" }}>
            {[
              "Salesforce",
              "Agentforce",
              "Agentic AI",
              "Workflow Automation",
            ].map((item) => (
              <span key={item} style={tag}>{item}</span>
            ))}
          </div>

          <div
            style={{
              position: "relative",
              aspectRatio: "16 / 9",
              overflow: "hidden",
              borderRadius: "12px",
              maxWidth: "800px",
              margin: "0 auto",
            }}
          >
            <iframe
              src="https://www.loom.com/embed/086fed70bd3c491d880cad6c6ce93efb"
              title="Salesforce Agentforce Demo"
              allowFullScreen
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
            />
          </div>

          <div style={{ ...grid, marginTop: "24px" }}>
            <div>
              <h4 style={{ color: colors.green, marginBottom: "8px" }}>
                Business Challenge
              </h4>
              <p>
                Manual maintenance triage and vendor coordination
                lead to delayed responses and frustrated tenants.
              </p>
            </div>

            <div>
              <h4 style={{ color: colors.green, marginBottom: "8px" }}>
                Solution
              </h4>
              <p>
                A multi-agent AI solution that automates request
                triage, recommends vendors based on service
                requirements and streamlines coordination with
                human approval.
              </p>
            </div>

            <div>
              <h4 style={{ color: colors.green, marginBottom: "8px" }}>
                Business Value
              </h4>
              <p>
                Designed to enable faster responses, reduce
                administrative workload and improve tenant
                experience while maintaining human oversight.
              </p>
            </div>
          </div>

          <a
            href="https://www.loom.com/share/086fed70bd3c491d880cad6c6ce93efb"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...outlineButton, marginTop: "24px" }}
          >
            Open Full Demo ↗
          </a>
        </div>
      </section>

      <section id="experience" style={section}>
        <p style={eyebrow}>PROFESSIONAL EXPERIENCE</p>
        <h2 style={heading}>Experience & Impact</h2>

        <div style={{ display: "grid", gap: "16px" }}>
          {experiences.map((experience) => (
            <article
              key={`${experience.company}-${experience.dates}`}
              style={{
                ...card,
                borderLeft: `4px solid ${colors.green}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "8px",
                }}
              >
                <h3 style={{ fontSize: "22px", color: colors.green }}>
                  {experience.company}
                </h3>
                <p style={{ fontSize: "13px", color: colors.muted }}>
                  {experience.dates}
                </p>
              </div>

              <strong>{experience.role}</strong>

              <ul style={{ paddingLeft: "20px", marginTop: "12px" }}>
                {experience.points.map((point) => (
                  <li key={point} style={{ marginBottom: "8px" }}>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" style={section}>
        <p style={eyebrow}>SKILLS</p>
        <h2 style={heading}>Technical Toolkit</h2>

        <div style={grid}>
          {skills.map((group) => (
            <div key={group.title} style={card}>
              <h3 style={{ marginBottom: "16px", fontSize: "18px" }}>
                {group.title}
              </h3>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                {group.items.map((item) => (
                  <span key={item} style={tag}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="education" style={section}>
        <p style={eyebrow}>EDUCATION & ACHIEVEMENTS</p>
        <h2 style={heading}>Academic Background</h2>

        <div style={grid}>
          <div style={card}>
            <h3 style={{ fontSize: "18px" }}>
              Rochester Institute of Technology
            </h3>
            <p>MS in Computer Science</p>
            <p style={{ color: colors.muted }}>Dec 2020</p>
          </div>

          <div style={card}>
            <h3 style={{ fontSize: "18px" }}>
              University of Mumbai
            </h3>
            <p>BE in Information Technology</p>
            <p style={{ color: colors.muted }}>May 2016</p>
          </div>
        </div>

        <div style={{ ...card, marginTop: "16px" }}>
          <h3 style={{ marginBottom: "12px" }}>
            Certifications & Achievements
          </h3>
          <ul style={{ paddingLeft: "20px" }}>
            <li>
              Data Visualization with Tableau Certificate —
              Tableau, Coursera
            </li>
            <li>
              Advanced Graduate Certificate in Big Data Analytics —
              Rochester Institute of Technology
            </li>
            <li>
              VMware CodeHouse 2020 Hackathon — Selected as one of
              20 female students nationwide.
            </li>
          </ul>
        </div>
      </section>

      <section
        id="contact"
        style={{
          ...section,
          background: colors.sage,
          borderRadius: "20px",
          padding: "40px 24px",
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        <p style={eyebrow}>GET IN TOUCH</p>
        <h2 style={heading}>Let&apos;s Connect</h2>

        <p>Open to Solution Engineering opportunities.</p>

        <div
          style={{
            display: "grid",
            gap: "6px",
            marginTop: "20px",
            overflowWrap: "anywhere",
          }}
        >
          <a href="mailto:mansisomani25@gmail.com">
            mansisomani25@gmail.com
          </a>
          <p>Seattle, Washington</p>
        </div>

        <div style={{ ...links, justifyContent: "center" }}>
          <a href="mailto:mansisomani25@gmail.com" style={button}>
            Email Me
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={outlineButton}
          >
            View Resume ↗
          </a>

          <a
            href="/resume.pdf"
            download="MansiSomani_Resume.pdf"
            style={outlineButton}
          >
            Download Resume ↓
          </a>
        </div>

        <div style={{ ...links, justifyContent: "center" }}>
          <a
            href="https://www.linkedin.com/in/mansisomani/"
            target="_blank"
            rel="noopener noreferrer"
            style={outlineButton}
          >
            LinkedIn ↗
          </a>

          {social
            .filter((item) => item.name === "GitHub")
            .map((item) => (
              <a
                key={item.name}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                style={outlineButton}
              >
                GitHub ↗
              </a>
            ))}
        </div>
      </section>
    </main>
  );
}
