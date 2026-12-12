import IconArrowUp from "@tabler/icons-react/icons/IconArrowUp";
import IconArrowUpRight from "@tabler/icons-react/icons/IconArrowUpRight";
import IconBrandGithub from "@tabler/icons-react/icons/IconBrandGithub";
import IconBrandLinkedin from "@tabler/icons-react/icons/IconBrandLinkedin";
import IconDownload from "@tabler/icons-react/icons/IconDownload";
import IconMapPin from "@tabler/icons-react/icons/IconMapPin";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { Header } from "@/components/header";
import { careerYears } from "@/lib/career";

const currentYear = new Date().getFullYear();

const jobs = [
  {
    date: "Aug 2025 — Present",
    company: "Infosys",
    client: "Microsoft",
    role: "Power Platform & Copilot Studio Developer",
    details: [
      "I contribute to the Power CAT Copilot Studio Kit, an open-source toolkit for people building and managing Microsoft Copilot Studio agents.",
      "My work covers agent testing, governance workflows, prompt quality, and analytics for tracking agent performance and usage.",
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

const skills = [
  [
    "Power Platform",
    "Copilot Studio, Power Apps code apps, Dataverse and plug-ins, Power Automate, model-driven and canvas apps, Dynamics 365, Customer Insights, Power BI",
  ],
  [
    "AI agents",
    "Copilot Studio Kit, agent testing and analytics, declarative agents, Direct Line, Adaptive Cards, MCP servers",
  ],
  [
    "Engineering",
    "TypeScript, React, C#, JavaScript, Python, SQL, KQL, OData Web API, Vite, Tailwind CSS, shadcn/ui, TanStack Query, Zustand",
  ],
  ["Data & machine learning", "NumPy, pandas, scikit-learn, seaborn, NLTK"],
  [
    "Delivery & operations",
    "PAC CLI, solutions and ALM, Power Platform Pipelines, Azure DevOps, GitHub, Application Insights, Entra ID, governance",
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
            <a className="button" href={resume} download>
              <IconDownload size={19} />
              Resume
            </a>
            <div className="social">
              <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <IconBrandGithub />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <IconBrandLinkedin />
              </a>
            </div>
          </div>
        </div>
        <div className="workstation" aria-hidden="true">
          <img src="/workstation.webp" alt="" width="1402" height="1122" fetchPriority="high" />
        </div>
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
            <details>
              <summary>
                <span className="date">{job.date}</span>
                <span className="job">
                  <strong>
                    {job.company}
                    {job.client && <span> for {job.client}</span>}
                  </strong>
                  <span>{job.role}</span>
                </span>
                <IconPlus className="expand" aria-hidden="true" size={22} />
              </summary>
              <div className="details">
                {job.details.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function HomePage() {
  return (
    <div id="home">
      <Header />
      <main>
        <Intro />
        <div className="wrap">
          <Experience />
          <section className="section" id="skills">
            <h2>Skills</h2>
            <dl className="skills">
              {skills.map(([name, list]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{list}</dd>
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
                <p>Rajalakshmi Engineering College</p>
                <p>B.Tech · 2017–2021 · 8.7 CGPA</p>
                <p>
                  TCS Wings1 certifications in Machine First and Intelligent Business Automation.
                  Recognized as High Talent at TCS.
                </p>
              </div>
            </div>
          </section>
          <section className="section" id="contact">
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
          </section>
        </div>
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
