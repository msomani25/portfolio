
import { home, person, social } from "@/resources";

export const metadata = {
  title: "Mansi Somani | Solution Engineering",
  description: "Solution Engineering, AI, Automation and Technical Demos",
};

export default function Home() {
  const card = {
    border: "1px solid var(--neutral-alpha-medium)",
    borderRadius: "16px",
    padding: "24px",
    background: "var(--page-background)",
  };

  const button = {
    display: "inline-block",
    padding: "12px 24px",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: 600,
  };

  const section = {
    padding: "48px 0",
    scrollMarginTop: "100px",
  };

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
  };

  const experiences = [
    {
      company: "Salesforce",
      role: "Software Engineer",
      dates: "Jan 2022 – May 2023",
      points: [
        "Developed a centralized log metrics framework supporting 30+ engineering teams.",
        "Delivered recurring technical demos and collaborated with cross-functional stakeholders to drive adoption.",
      ],
    },
    {
      company: "Intuit",
      role: "Software Engineer",
      dates: "Feb 2021 – Dec 2021",
      points: [
        "Contributed to automated payroll solutions and customer feedback integrations.",
        "Increased survey engagement by 25% through Qualtrics integration.",
        "Engaged with small business customers to understand their needs and challenges.",
      ],
    },
    {
      company: "Teradata",
      role: "Software Engineering Intern",
      dates: "May 2019 – Dec 2019",
      points: [
        "Built a Kubernetes proof of concept that reduced root cause analysis time by 50%.",
        "Delivered technical training to 15+ team members.",
      ],
    },
    {
      company: "GEP",
      role: "Software Engineer",
      dates: "Jul 2016 – Jul 2017",
      points: [
        "Developed enterprise procurement solutions and optimized authentication performance.",
      ],
    },
  ];

  return (
    <main
      style={{
        width: "100%",
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "24px",
        lineHeight: 1.7,
      }}
    >
      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "24px",
          padding: "20px 0",
        }}
      >
        <a href="#about">About</a>
        <a href="#demos">Demos</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </nav>

      <section
        id="about"
        style={{
          ...section,
          textAlign: "center",
          padding: "60px 0",
        }}
      >
        <p
          style={{
            color: "#2563eb",
            letterSpacing: "2px",
            fontWeight: 600,
            fontSize: "14px",
          }}
        >
          BRIDGING BUSINESS AND TECHNOLOGY
        </p>

        <h1
          style={{
            fontSize: "clamp(40px, 7vw, 68px)",
            lineHeight: 1.2,
            margin: "20px 0",
          }}
        >
          Mansi <span style={{ color: "#2563eb" }}>Somani</span>
        </h1>

        <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>
          Solution Engineering | AI & Automation
        </h2>

        <p
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            fontSize: "18px",
            opacity: 0.85,
          }}
        >
          With 4+ years of software engineering experience at
          Salesforce, Intuit and beyond, I bring together technical
          expertise, customer discovery, solution design and
          storytelling to solve meaningful business challenges.
          I enjoy translating complex technical capabilities into
          practical solutions that deliver measurable business value.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "16px",
            marginTop: "32px",
          }}
        >
          <a href="#demos" style={button}>
            Watch My Demos
          </a>
          <a
            href="#contact"
            style={{
              ...button,
              background: "transparent",
              color: "inherit",
              border: "1px solid #2563eb",
            }}
          >
            Get in Touch
          </a>
        </div>
      </section>

      <section id="demos" style={section}>
        <p style={{ color: "#2563eb", letterSpacing: "2px" }}>
          SOLUTION DEMOS
        </p>

        <h2 style={{ fontSize: "32px", marginBottom: "12px" }}>
          See It in Action
        </h2>

        <p style={{ marginBottom: "24px", opacity: 0.8 }}>
          Business-focused solution walkthroughs and technical demonstrations.
        </p>

        <div style={card}>
          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
              borderRadius: "12px",
            }}
          >
            <iframe
              src="https://www.loom.com/embed/086fed70bd3c491d880cad6c6ce93efb"
              title="Salesforce Agentforce Demo"
              frameBorder="0"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
              }}
            />
          </div>

          <h3 style={{ fontSize: "24px", marginTop: "24px" }}>
            AI-Powered Maintenance Management
          </h3>

          <p style={{ margin: "12px 0", opacity: 0.85 }}>
            Transforming property management operations with Salesforce Agentforce.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              margin: "20px 0",
            }}
          >
            {["Salesforce", "Agentforce", "Agentic AI", "Workflow Automation"].map(
              (tag) => (
                <span
                  key={tag}
                  style={{
                    background: "#dbeafe",
                    color: "#1d4ed8",
                    borderRadius: "20px",
                    padding: "4px 12px",
                    fontSize: "13px",
                  }}
                >
                  {tag}
                </span>
              )
            )}
          </div>

          <div style={grid}>
            <div>
              <h4>Business Challenge</h4>
              <p>
                Manual maintenance triage and vendor coordination
                lead to delayed responses, higher operational costs
                and frustrated tenants.
              </p>
            </div>

            <div>
              <h4>Solution</h4>
              <p>
                Intelligent maintenance triage, automated vendor
                coordination and human-in-the-loop review using
                Salesforce Agentforce.
              </p>
            </div>

            <div>
              <h4>Business Value</h4>
              <p>
                Designed to enable faster responses, reduced
                administrative workload, scalable operations and
                improved tenant experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" style={section}>
        <p style={{ color: "#2563eb", letterSpacing: "2px" }}>
          EXPERIENCE
        </p>

        <h2 style={{ fontSize: "32px", marginBottom: "24px" }}>
          Where I've Made an Impact
        </h2>

        <div style={{ display: "grid", gap: "20px" }}>
          {experiences.map((experience) => (
            <div key={experience.company} style={card}>
              <h3 style={{ fontSize: "22px", color: "#2563eb" }}>
                {experience.company}
              </h3>
              <strong>{experience.role}</strong>
              <p style={{ opacity: 0.7, fontSize: "14px" }}>
                {experience.dates}
              </p>
              <ul style={{ paddingLeft: "20px", marginTop: "12px" }}>
                {experience.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" style={section}>
        <p style={{ color: "#2563eb", letterSpacing: "2px" }}>
          SKILLS
        </p>

        <h2 style={{ fontSize: "32px", marginBottom: "24px" }}>
          Technical Toolkit
        </h2>

        <div style={grid}>
          {[
            {
              title: "Solution Engineering",
              skills: [
                "Customer Discovery",
                "Technical Demonstrations",
                "Proofs of Concept",
                "Stakeholder Communication",
                "Solution Design",
              ],
            },
            {
              title: "AI & Automation",
              skills: [
                "Salesforce Agentforce",
                "Agentic Workflows",
                "LLM Integrations",
                "Workflow Automation",
                "Python",
              ],
            },
            {
              title: "Engineering & Integrations",
              skills: [
                "Java & Spring",
                "REST APIs",
                "SQL & JavaScript",
                "Docker & Kubernetes",
                "AWS & Azure",
              ],
            },
          ].map((group) => (
            <div key={group.title} style={card}>
              <h3 style={{ marginBottom: "12px" }}>{group.title}</h3>
              <ul style={{ paddingLeft: "20px" }}>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="education" style={section}>
        <p style={{ color: "#2563eb", letterSpacing: "2px" }}>
          EDUCATION
        </p>

        <h2 style={{ fontSize: "32px", marginBottom: "24px" }}>
          Academic Background
        </h2>

        <div style={grid}>
          <div style={card}>
            <h3>Rochester Institute of Technology</h3>
            <p>MS in Computer Science</p>
            <p>Advanced Graduate Certificate in Big Data Analytics</p>
            <p style={{ opacity: 0.7 }}>2020</p>
          </div>

          <div style={card}>
            <h3>University of Mumbai</h3>
            <p>BE in Information Technology</p>
            <p style={{ opacity: 0.7 }}>2016</p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        style={{ ...section, textAlign: "center" }}
      >
        <p style={{ color: "#2563eb", letterSpacing: "2px" }}>
          GET IN TOUCH
        </p>

        <h2 style={{ fontSize: "36px", margin: "12px 0" }}>
          Let's Connect
        </h2>

        <p>
          Let's explore how technology can solve meaningful business challenges.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "16px",
            marginTop: "24px",
          }}
        >
          {social
            .filter((item) =>
              ["LinkedIn", "Email", "GitHub"].includes(item.name)
            )
            .map((item) => (
              <a key={item.name} href={item.link} style={button}>
                {item.name}
              </a>
            ))}
        </div>

        <p style={{ marginTop: "24px", opacity: 0.7 }}>
          Seattle, Washington
        </p>
      </section>
    </main>
  );
}
