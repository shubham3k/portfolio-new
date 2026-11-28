import Image from "next/image";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import Header from "./site-header";

const resumeUrl = "https://drive.google.com/file/d/1kZCLOSbtTa63ecW8r6O_0M84srmIU_T8/view?usp=drive_link";
const projects = [
  {
    number: "01",
    category: "PERSONAL AI · MULTIMODAL RAG",
    title: "Personal Life OS",
    description: "A multimodal knowledge system that makes personal notes, documents, images, and voice recordings searchable from one place. It turns scattered information into a useful memory layer, then retrieves the right context when a question comes up.",
    highlights: [
      "Process documents and notes alongside OCR-extracted image text and Whisper-generated audio transcripts.",
      "Index more than 200K embeddings and search across a library of 1,000+ documents using a retrieval-augmented generation pipeline.",
      "Tune retrieval and response flow for 92% retrieval accuracy with typical queries completing in under 500ms.",
    ],
    result: "92% retrieval accuracy · 1,000+ documents · under 500ms",
    tags: ["Python", "FastAPI", "LangChain", "ChromaDB", "pgvector", "Whisper", "OCR"],
    mark: "MEMORY / 01",
  },
  {
    number: "02",
    category: "VOICE AI · ENTERPRISE AUTOMATION",
    title: "Voice Agents for Enterprise",
    description: "Bilingual English and Hindi voice agents built for real estate and insurance workflows. The agents guide callers through natural conversations, capture useful lead information, and pass qualified outcomes into the team’s existing CRM process.",
    highlights: [
      "Automate lead qualification and objection handling while keeping the conversation natural in both English and Hindi.",
      "Connect agent actions to CRM APIs so captured details and next steps move into the client workflow.",
      "Own delivery across requirements, integration, deployment, monitoring, and documentation.",
    ],
    result: "Bilingual deployments · real estate and insurance · CRM handoff",
    tags: ["LLM APIs", "Voice AI", "English + Hindi", "CRM APIs", "Tool calling"],
    mark: "VOICE / 02",
  },
  {
    number: "03",
    category: "WORKFLOW AUTOMATION · N8N",
    title: "n8n Agency Automation Suite",
    description: "Three client-serving AI workflows that take recurring agency tasks from request to handoff. The suite runs on AWS and gives the team repeatable ways to onboard clients, prepare content, and report on campaign activity.",
    highlights: [
      "Automate client onboarding and generate a strategy brief in about 60 seconds.",
      "Create platform-specific social captions and compile weekly campaign reports from connected tools and APIs.",
      "Deploy the workflows over HTTPS on AWS EC2, using Docker and Nginx for hosting and routing.",
    ],
    result: "3 live workflows · AWS EC2 · onboarding brief in about 60 seconds",
    tags: ["n8n", "Gemini API", "Docker", "Nginx", "AWS EC2", "Webhooks"],
    mark: "SYSTEMS / 03",
  },
  {
    number: "04",
    category: "LLM RELIABILITY · AGENTIC RAG",
    title: "A more resilient layer for LLM applications.",
    description: "A reliability layer for applications that depend on language models. It combines provider routing, safe retries, output validation, semantic caching, and persistent memory so an upstream model failure does not have to become a user-facing failure.",
    highlights: [
      "Route requests across Groq, Cerebras, Gemini, and Ollama with fallback behavior when a provider is unavailable.",
      "Use circuit breakers and validated structured outputs to contain failures and keep downstream steps predictable.",
      "Reuse semantically similar responses through a cache with an 89% hit rate, while keeping persistent agent memory available across sessions.",
    ],
    result: "4-provider fallback · 89% semantic-cache hit rate",
    tags: ["Groq", "Cerebras", "Gemini", "Ollama", "Pydantic", "pgvector"],
    mark: "RELIABILITY / 04",
  },
];

const experiences = [
  {
    date: "MAR 2026 — PRESENT",
    company: "digiPanda Consulting Pvt Ltd",
    title: "AI Automation Engineer · Agentic Systems & Voice AI",
    place: "Noida · On-site",
    points: [
      "Built and deployed bilingual English and Hindi voice agents for real estate and insurance, automating lead qualification, objection handling, and CRM handoffs.",
      "Created 50+ multi-step workflows across n8n, Make.com, and Zapier to reduce manual information extraction, classification, and content-processing handoffs.",
      "Integrated LLM agents with CRM APIs and handled delivery from requirements through deployment, monitoring, and documentation.",
    ],
  },
  {
    date: "AUG 2025 — JAN 2026",
    company: "Seceon Inc",
    title: "Software Engineer Intern · AI Platform & MCP Server",
    place: "Hybrid",
    points: [
      "Built MCP integrations and tool-calling pipelines that let LLMs query live security data in an AI-driven SIEM platform.",
      "Developed Python log-parsing and ingestion services to normalize firewall and network-device logs into structured, AI-ready records.",
      "Contributed backend services for high-volume event streams and AI-based classification.",
    ],
  },
  {
    date: "JUL 2025 — AUG 2025",
    company: "KPB Support Solution Pvt Ltd",
    title: "Backend Developer Intern",
    place: "Remote",
    points: [
      "Designed backend architecture and REST APIs for an ERP system using Node.js and Express, with JWT authentication and role-based access control.",
      "Designed PostgreSQL schemas and MongoDB aggregation queries to support the application’s data and reporting needs.",
      "Improved API performance through query optimization and structured data modeling.",
    ],
  },
];

export default function Home() {
  return (
    <main className="portfolio" id="home">
      <Header />

      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-copy">
          <div className="eyebrow"><b>AI AUTOMATION ENGINEER</b> &nbsp;·&nbsp; NOIDA, INDIA</div>
          <h1 id="hero-title">Shubham<br /><em>Kushwaha.</em></h1>
          <div className="hero-tag">I BUILD SYSTEMS THAT GIVE YOU TIME BACK.</div>
          <p>I turn messy, repetitive work into calm, reliable software — through AI agents, voice interfaces, and thoughtful automation.</p>
          <div className="actions">
            <a className="button" href="#work">Explore my work <ArrowDown size={14} /></a>
            <a className="underlink" href={resumeUrl} target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={12} /></a>
          </div>
          <div className="socials">
            <a href="https://github.com/shubham3k" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
            <a href="https://www.linkedin.com/in/shubham-kushwaha-bb1712251/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
            <a href="mailto:shubhamkushwaha2536@gmail.com" aria-label="Email"><Mail size={16} /></a>
          </div>
        </div>
        <div className="hero-foot">INDEPENDENT THINKING<br />USEFUL SOFTWARE<br />BUILT WITH INTENTION</div>
      </section>

      <section className="section" id="about">
        <div className="shell">
          <div className="kicker"><b>01</b><i /> A LITTLE ABOUT ME</div>
          <h2 className="heading">Practical AI.<br /><em>Human outcomes.</em></h2>
          <div className="intro-layout">
            <p className="intro">I’m an AI automation engineer working where product thinking meets applied AI. I like the hard middle: taking a promising model or workflow and making it dependable enough for someone else to rely on.</p>
            <div className="portrait-card"><Image src="/data/portrait.jpeg" alt="Shubham Kushwaha" fill sizes="(max-width: 540px) 110px, 190px" /></div>
          </div>
          <div className="stats">
            <div><strong>92<span>%</span></strong><small>RAG retrieval accuracy</small></div>
            <div><strong>200<span>K</span></strong><small>Embeddings searched</small></div>
            <div><strong>&lt;500<span>ms</span></strong><small>Average retrieval time</small></div>
            <div><strong>160<span>+</span></strong><small>LeetCode problems solved</small></div>
          </div>
          <div className="education">
            <div><h3>Kashi Institute of Technology</h3><p>B.Tech, Computer Science &amp; Engineering · CGPA 7.49</p></div>
            <span>2022 — 2026</span>
          </div>
          <div className="achievements">CONTINUOUS LEARNING &nbsp;·&nbsp; Google Cloud DevOps — KodeKloud &nbsp;·&nbsp; GIS — IIRS / ISRO &nbsp;·&nbsp; McKinsey Forward</div>
        </div>
      </section>

      <section className="section alt" id="work">
        <div className="shell">
          <div className="kicker"><b>02</b><i /> SELECTED WORK</div>
          <h2 className="heading">Thoughtful tools.<br /><em>Measurable impact.</em></h2>
          <p className="intro">A few systems I’ve worked on across personal AI, voice, and business automation.</p>
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <div className="art" aria-label={`Abstract artwork for ${project.title}`}>
                <span className="art-label">{project.mark}</span>
                <div className="art-center">{project.number}<br />SYSTEM</div>
              </div>
              <div className="project-copy">
                <div className="category">{project.category}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="project-highlights">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                <div className="result">↗ &nbsp;{project.result}</div>
                <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a className="project-link" href="https://github.com/shubham3k" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={13} /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="experience">
        <div className="shell">
          <div className="kicker"><b>03</b><i /> WHERE I’VE BEEN</div>
          <h2 className="heading">Good work comes<br /><em>from good teams.</em></h2>
          <p className="intro">A growing career across AI platforms, backend engineering, and automation.</p>
          <div className="roles">
            {experiences.map((experience) => (
              <article className="role" key={experience.company}>
                <div className="role-top"><span>{experience.date}</span><span>{experience.place}</span></div>
                <h3>{experience.company}</h3>
                <div className="role-title">{experience.title}</div>
                <ul>{experience.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="toolkit">
        <div className="shell">
          <div className="kicker"><b>04</b><i /> MY TOOLKIT</div>
          <h2 className="heading">Curious by nature.<br /><em>Practical by default.</em></h2>
          <div className="skill-grid">
            <div className="skill"><h3>AI &amp; Agents</h3><p>OpenAI · Anthropic · Gemini · LangChain · LangGraph · CrewAI · MCP · RAG · Prompt engineering</p></div>
            <div className="skill"><h3>Retrieval &amp; Data</h3><p>Embeddings · ChromaDB · pgvector · HNSW · Hybrid search · Semantic caching · MongoDB · PostgreSQL</p></div>
            <div className="skill"><h3>Automation &amp; Backend</h3><p>n8n · Make · Zapier · Node.js · Express · REST · GraphQL · Webhooks</p></div>
            <div className="skill"><h3>Build &amp; Ship</h3><p>JavaScript · TypeScript · Python · Java · React · Next.js · AWS · Docker · Nginx · GitHub Actions · Linux</p></div>
          </div>
          <div className="specialist"><b>ENGINEERING VALUES</b><span>Reliability · Clear interfaces · Useful observability · Thoughtful fallbacks · Human handoffs</span></div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="shell">
          <div className="kicker"><b>05</b><i /> HAVE SOMETHING IN MIND?</div>
          <h2>Let’s make<br /><em>work work.</em></h2>
          <p className="contact-copy">I’m open to thoughtful conversations, ambitious problems, and teams who care about what they ship.</p>
          <a className="email" href="mailto:shubhamkushwaha2536@gmail.com">shubhamkushwaha2536@gmail.com <ArrowUpRight size={14} /></a>
          <footer className="footer"><span>© {new Date().getFullYear()} SHUBHAM KUSHWAHA</span><span>BUILT WITH CARE IN INDIA</span><a href="#home">BACK TO TOP ↑</a></footer>
        </div>
      </section>
      <Analytics />
    </main>
  );
}
