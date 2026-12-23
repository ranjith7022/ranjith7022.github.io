import IconArrowUp from "@tabler/icons-react/icons/IconArrowUp";
import IconArrowUpRight from "@tabler/icons-react/icons/IconArrowUpRight";
import IconBrandGithub from "@tabler/icons-react/icons/IconBrandGithub";
import IconBrandLinkedin from "@tabler/icons-react/icons/IconBrandLinkedin";
import IconDownload from "@tabler/icons-react/icons/IconDownload";
import IconEye from "@tabler/icons-react/icons/IconEye";
import IconMapPin from "@tabler/icons-react/icons/IconMapPin";
import { Header } from "@/components/header";
import { PixelIcon, type PixelIconName } from "@/components/pixel-icon";
import { careerYears } from "@/lib/career";
import { openTerminal } from "@/lib/terminal";

const currentYear = new Date().getFullYear();

const jobs = [
  {
    date: "Aug 2025 — Present",
    company: "Infosys",
    client: "Microsoft",
    role: "Power Platform & Copilot Studio Developer",
    details: [
      "I contribute to the Power CAT Copilot Studio Kit, an open-source toolkit for people building and managing Microsoft Copilot Studio agents.",
    ],
  },
  {
    date: "2025",
    company: "Central Bank",
    role: "Dynamics 365 Developer",
    details: [
      "I built onboarding journeys tailored to different account types in Dynamics 365. I also created marketing emails and set up consent rules so only customers who opted in would receive them.",
      "I brought customer and financial records together in Customer Insights to help the bank reach the right audience for each campaign.",
    ],
  },
  {
    date: "2022 — 2024",
    company: "TCS",
    client: "Humana",
    role: "Dynamics 365 Developer",
    details: [
      "I customized Dynamics 365 forms with JavaScript and connected workflows to external services for tasks such as address verification.",
      "I automated the assignment of new leads to agents so the team could follow up without waiting for manual routing.",
    ],
  },
];

const kitAreas: [PixelIconName, string][] = [
  ["testing", "Agent testing"],
  ["governance", "Governance workflows"],
  ["prompts", "Prompt quality"],
  ["analytics", "Performance & usage analytics"],
];

const skills = [
  [
    "Power Platform",
    "Copilot Studio, Power Apps code apps, Dataverse and plug-ins, Power Automate, Model-driven and canvas apps, Dynamics 365, Customer Insights, Power BI",
  ],
  [
    "AI agents",
    "Copilot Studio Kit, Agent testing and analytics, Declarative agents, Direct Line, Adaptive Cards, MCP servers",
  ],
  [
    "Engineering",
    "TypeScript, React, C#, JavaScript, Python, SQL, KQL, OData Web API, Vite, Tailwind CSS, shadcn/ui, TanStack Query, Zustand",
  ],
  ["Data & machine learning", "NumPy, pandas, scikit-learn, seaborn, NLTK"],
  [
    "Delivery & operations",
    "PAC CLI, Solutions and ALM, Power Platform Pipelines, Azure DevOps, GitHub, Application Insights, Entra ID, Governance",
  ],
];

const certifications = [
  ["PL-400", "Power Platform Developer Associate"],
  ["PL-500", "Power Automate RPA Developer Associate"],
  ["MB-910", "Dynamics 365 Fundamentals"],
];

const email = "mailranjith7022@gmail.com";
const github = "https://github.com/ranjith7022";
const linkedin = "https://www.linkedin.com/in/ranjith-kumar-m-739505154/";
const kit = "https://github.com/microsoft/Power-CAT-Copilot-Studio-Kit";
const resume = "/Ranjith-Kumar-Resume.pdf";

function Intro() {
  return (
    <section id="about" aria-label="About">
      <div className="wrap intro">
        <div className="bio">
          <div className="status">
            <span>
              <i aria-hidden="true" />
              Open to work
            </span>
            <span>
              <IconMapPin size={17} />
              Chennai, India
            </span>
          </div>
          <h1>
            Ranjith Kumar M<span aria-hidden="true" />
          </h1>
          <p className="role">Dynamics 365 &amp; Power Platform Developer</p>
          <p className="summary">
            At Infosys, I work on Microsoft’s Copilot Studio Kit to help teams test and monitor AI
            agents. I’ve also automated customer workflows in banking and healthcare.
          </p>
          <div className="actions">
            <a className="button primary" href={`mailto:${email}`}>
              Get in touch <IconArrowUpRight size={20} />
            </a>
            <div className="resume-actions">
              <a className="button" href={resume} target="_blank" rel="noreferrer">
                <IconEye size={19} />
                View resume
              </a>
              <a
                className="button"
                href={resume}
                download
                aria-label="Download resume"
                title="Download resume"
              >
                <IconDownload size={19} />
              </a>
            </div>
            <div className="social">
              <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <IconBrandGithub />
                <span>GitHub</span>
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <IconBrandLinkedin />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
        <button
          className="workstation"
          aria-label="Open the interactive terminal"
          aria-haspopup="dialog"
          onClick={openTerminal}
        >
          <img src="/workstation.webp" alt="" width="1402" height="1122" fetchPriority="high" />
          <span className="workstation-hint" aria-hidden="true">
            Click to open terminal
          </span>
        </button>
      </div>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section className="feature" aria-labelledby="feature-title">
      <div className="wrap">
        <div className="feature-copy">
          <p className="feature-label">Current work · Open source</p>
          <h2 id="feature-title">Copilot Studio Kit</h2>
          <p>
            I contribute to Microsoft’s Power CAT toolkit for people who build and manage Copilot
            Studio agents.
          </p>
          <a className="button" href={kit} target="_blank" rel="noreferrer">
            View on GitHub <IconArrowUpRight size={20} />
          </a>
        </div>
        <ul className="kit-areas" aria-label="Areas I work on">
          {kitAreas.map(([icon, name]) => (
            <li key={name}>
              <PixelIcon name={icon} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-heading">
        <h2>Experience</h2>
        <span className="years">{careerYears}+ years</span>
      </div>
      <ol className="timeline">
        {jobs.map((job) => (
          <li key={job.company}>
            <span className="date">{job.date}</span>
            <div className="job">
              <h3>
                {job.company}
                {job.client && <span> for {job.client}</span>}
              </h3>
              <p className="job-role">{job.role}</p>
              {job.details.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function HomePage() {
  return (
    <div id="home">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Intro />
        <FeaturedWork />
        <div className="wrap">
          <Experience />
          <section className="section" id="skills">
            <h2>Skills</h2>
            <dl className="skills">
              {skills.map(([name, list]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    <ul>
                      {list.split(", ").map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="section" id="credentials">
            <h2>Credentials</h2>
            <div className="credentials">
              <div>
                <h3>Microsoft certifications</h3>
                <ul>
                  {certifications.map(([code, name]) => (
                    <li key={code}>
                      <span>{code}</span>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Education &amp; training</h3>
                <p className="school">Rajalakshmi Engineering College</p>
                <p className="degree">B.Tech · 2017–2021 · 8.7 CGPA</p>
                <p>
                  TCS Wings1 certifications in Machine First and Intelligent Business Automation.
                  Recognized as High Talent at TCS.
                </p>
              </div>
            </div>
          </section>
        </div>
        <section id="contact">
          <div className="wrap">
            <h2>Contact</h2>
            <p>I'm open to roles in Dynamics 365, Power Platform, and AI automation.</p>
            <a className="email" href={`mailto:${email}`}>
              {email} <IconArrowUpRight />
            </a>
            <div className="links">
              <a href={github} target="_blank" rel="noreferrer">
                GitHub <IconArrowUpRight />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer">
                LinkedIn <IconArrowUpRight />
              </a>
              <a href={resume} target="_blank" rel="noreferrer">
                View resume <IconArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>© {currentYear} Ranjith Kumar M</span>
        <a href="#home">
          Back to top <IconArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
