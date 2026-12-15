import { Link, Navigate, useParams } from "react-router-dom";
import SEO from "./SEO";
import "../styles/Company.css";
import "../styles/Insights.css";
import "../styles/CompanyTypography.css";
import "../styles/Founder.css";

const Arrow = () => <span aria-hidden="true">→</span>;
const Button = ({
  to,
  children,
  light = false,
}: {
  to: string;
  children: React.ReactNode;
  light?: boolean;
}) => (
  <Link className={`company-button${light ? " light" : ""}`} to={to}>
    {children} <Arrow />
  </Link>
);
const audiences = [
  [
    "Students",
    "Build career-ready fluency through portfolios and live projects.",
  ],
  [
    "Faculty & Academicians",
    "Teach, research and assess well in an AI-shaped classroom.",
  ],
  [
    "Working Professionals",
    "Create better workflows and grow confidently alongside AI.",
  ],
  [
    "Homemakers",
    "Use AI for everyday planning, learning and new possibilities.",
  ],
  [
    "Kids · Classes 6–12",
    "Explore, create and learn safe AI habits through age-aware projects.",
  ],
  [
    "Parent Safety Workshop",
    "Understand the tools, risks and conversations that support children.",
  ],
];
const services = [
  [
    "AI Readiness Assessment",
    "Understand current capability, governance gaps and priority risks.",
  ],
  [
    "AI Inventory & Risk Register",
    "Create visibility across systems, use cases, owners and risk.",
  ],
  [
    "Governance Framework Build",
    "Translate principles and policy into roles, controls, workflows and evidence.",
  ],
  [
    "Model & Vendor Risk Review",
    "Review internal models and third parties with proportionate diligence.",
  ],
  [
    "Governance Retainer",
    "Keep controls current as regulation, systems and use cases evolve.",
  ],
];

export function CompanyHomePage() {
  return (
    <div className="company-page">
      <SEO
        title="HamsaTech | AI with Empathy"
        description="Practical AI learning, governance consulting and human-centred products."
        path="/"
      />
      <section className="company-hero">
        <p className="company-kicker">
          HAMSA<strong>TECH</strong> · AI WITH EMPATHY
        </p>
        <h1>Build AI capability. Govern AI responsibly.</h1>
        <p className="company-lede">
          Practical learning, evidence-led consulting and human-centred products
          for an AI-shaped world.
        </p>
        <div className="company-actions">
          <Button to="/ai-labs">Explore AI Labs</Button>
          <Button to="/ai-governance" light>
            Explore Consulting
          </Button>
        </div>
      </section>
      <section className="company-section">
        <p className="company-kicker">Capability and accountability</p>
        <h2>Learn what AI can do. Put the right safeguards around it.</h2>
        <div className="track-grid">
          <article className="track-card labs">
            <span>01</span>
            <h3>AI Labs</h3>
            <p>
              Learn AI by building with it—guided, practical and grounded in
              responsible use.
            </p>
            <ul>
              <li>Programs for every stage of life</li>
              <li>College partnerships and faculty enablement</li>
              <li>Every learner builds an AI assistant or agent</li>
            </ul>
            <Button to="/ai-labs">Discover AI Labs</Button>
          </article>
          <article className="track-card governance">
            <span>02</span>
            <h3>AI Governance Consulting</h3>
            <p>
              Turn AI principles, regulations and risk expectations into
              controls your teams can operate and evidence.
            </p>
            <ul>
              <li>Readiness assessments and AI inventories</li>
              <li>Governance frameworks and operating models</li>
              <li>Model, use-case and vendor risk reviews</li>
            </ul>
            <Button to="/ai-governance" light>
              Explore consulting
            </Button>
          </article>
        </div>
      </section>
      <section className="company-section astra-feature">
        <div>
          <p className="company-kicker">Products</p>
          <h2>Technology with a human pulse.</h2>
          <p>
            Explore HamsaTech products, beginning with Astra—human-centred
            performance intelligence.
          </p>
          <Button to="/products">View products</Button>
        </div>
        <img src="/logo-mark-384.png" alt="HamsaTech swan and heart emblem" />
      </section>
      <section className="company-cta">
        <p className="company-kicker">Start a conversation</p>
        <h2>Where could thoughtful AI take you?</h2>
        <Button to="/contact" light>
          Talk to HamsaTech
        </Button>
      </section>
    </div>
  );
}

export function AILabsPage() {
  return (
    <div className="company-page">
      <SEO
        title="AI Labs | Learn AI by Building"
        description="Practical AI programs for students, educators, professionals, families and institutions."
        path="/ai-labs"
      />
      <section className="company-hero inner">
        <p className="company-kicker">AI Labs · Learn by building</p>
        <h1>Move from AI curiosity to confident creation.</h1>
        <p className="company-lede">
          Practical learning that builds useful skills, critical judgement and
          responsible AI habits.
        </p>
        <a className="company-button" href="#demo">
          Book a free demo session <Arrow />
        </a>
      </section>
      <section className="company-section">
        <p className="company-kicker">Why AI Labs</p>
        <h2>Build the confidence to use AI—not just talk about it.</h2>
        <div className="company-grid three">
          <article>
            <h3>Students need proof of skill</h3>
            <p>
              Create portfolios and real projects that connect learning with
              work.
            </p>
          </article>
          <article>
            <h3>Families need safe habits</h3>
            <p>Use AI thoughtfully, honestly and with age-aware guidance.</p>
          </article>
          <article>
            <h3>Institutions need live capability</h3>
            <p>
              Equip faculty and learners with relevant curriculum and applied
              projects.
            </p>
          </article>
        </div>
      </section>
      <section className="company-section pale">
        <p className="company-kicker">Programs for every learner</p>
        <h2>One learning philosophy, shaped around each audience.</h2>
        <div className="company-grid three">
          {audiences.map(([h, p]) => (
            <article key={h}>
              <h3>{h}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="company-section">
        <p className="company-kicker">10-week learning journey</p>
        <h2>Understand it. Use it. Build something valuable.</h2>
        <div className="journey">
          <article>
            <b>Weeks 1–4 · Common core</b>
            <h3>Strong foundations</h3>
            <ol>
              <li>AI basics and mental models</li>
              <li>Prompting with purpose</li>
              <li>Verifying answers and applying ethics</li>
              <li>Building useful workflows</li>
            </ol>
          </article>
          <article>
            <b>Weeks 5–10 · Audience track</b>
            <h3>Applied creation</h3>
            <p>
              Role-relevant practice, guided projects and feedback, ending with
              every learner building an AI assistant or agent.
            </p>
          </article>
        </div>
      </section>
      <section className="company-section">
        <p className="company-kicker">Flexible ways to engage</p>
        <h2>Learning that continues beyond a course.</h2>
        <div className="company-grid three">
          <article>
            <h3>Membership & subscriptions</h3>
            <p>
              Ongoing practice, current tools and a community for continued
              learning.
            </p>
          </article>
          <article>
            <h3>College partnerships</h3>
            <p>
              Learner and faculty programs aligned to institutional priorities.
            </p>
          </article>
          <article>
            <h3>Live student projects</h3>
            <p>Structured briefs that turn new skills into meaningful work.</p>
          </article>
        </div>
        <p className="placeholder">[Case study coming soon]</p>
      </section>
      <ContactForm kind="labs" />
    </div>
  );
}

export function AIGovernancePage() {
  return (
    <div className="company-page">
      <SEO
        title="AI Governance Consulting | HamsaTech"
        description="Practical AI governance assessments, frameworks, inventories and model or vendor risk reviews."
        path="/ai-governance"
      />
      <section className="company-hero inner dark">
        <p className="company-kicker">AI Governance Consulting</p>
        <h1>Turn AI responsibility into working controls and evidence.</h1>
        <p className="company-lede">
          We help organisations understand AI risk, establish accountable
          governance and show how their controls work in practice.
        </p>
        <a className="company-button light" href="#assessment">
          Request an AI governance assessment <Arrow />
        </a>
      </section>
      <section className="company-section">
        <p className="company-kicker">Consulting services</p>
        <h2>From scattered AI use to an operating governance system.</h2>
        <div className="service-list">
          {services.map(([h, p], i) => (
            <article key={h}>
              <span>0{i + 1}</span>
              <div>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="company-section dark">
        <p className="company-kicker">Framework-aware, context-specific</p>
        <h2>
          Global standards. Regional requirements. Your operating reality.
        </h2>
        <div className="framework-list">
          <span>ISO/IEC 42001</span>
          <span>NIST AI RMF</span>
          <span>EU AI Act readiness</span>
          <span>OECD AI Principles</span>
          <span>SDAIA AI RMF & PDPL</span>
          <span>Sector guidance</span>
        </div>
        <small>
          Scope is tailored to your sector, jurisdiction and applicable
          obligations. HamsaTech does not provide legal advice or certification.
        </small>
      </section>
      <section className="company-section">
        <p className="company-kicker">How we work</p>
        <h2>A clear path from uncertainty to action.</h2>
        <ol className="process-list">
          {[
            ["Scope", "Set boundaries and outcomes."],
            ["Inventory", "Map AI systems and vendors."],
            ["Assess", "Evaluate risks and controls."],
            ["Report", "Make findings decision-ready."],
            ["Plan", "Prioritise a 30–60–90 day roadmap."],
          ].map(([h, p]) => (
            <li key={h}>
              <b>{h}</b>
              <span>{p}</span>
            </li>
          ))}
        </ol>
      </section>
      <section className="company-section founder-block founder-inline">
        <img src="/anita-ayyagari.jpg" alt="Anita Ayyagari, founder of HamsaTech" />
        <div>
          <p className="company-kicker">Founder-led consulting</p>
          <h2>Anita Ayyagari</h2>
          <p>
            Anita brings 17 years in enterprise data and AI governance,
            responsible-AI PhD research, and experience at Salesforce and
            Informatica.
          </p>
          <p>
            Her approach joins rigorous governance with the realities of teams,
            systems and change.
          </p>
          <a
            className="company-button"
            href="https://anita-portfolio.hamsatech.ai/"
            target="_blank"
            rel="noreferrer"
          >
            View Anita’s portfolio <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <section className="company-section pale">
        <p className="company-kicker">Governance insights</p>
        <h2>Practical guidance for responsible AI teams.</h2>
        <ArticleCards />
      </section>
      <ContactForm kind="governance" />
    </div>
  );
}

function ContactForm({ kind }: { kind: "labs" | "governance" }) {
  const labs = kind === "labs";
  return (
    <section
      className="company-section form-section"
      id={labs ? "demo" : "assessment"}
    >
      <div>
        <p className="company-kicker">
          {labs ? "Free demo" : "Start with clarity"}
        </p>
        <h2>
          {labs
            ? "Experience an AI Labs session."
            : "Request an AI governance assessment."}
        </h2>
        <p>Submitting opens your email app with the details ready to send.</p>
      </div>
      <form
        action="mailto:contact@hamsatech.ai"
        method="post"
        encType="text/plain"
      >
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        {labs ? (
          <>
            <label>
              Role
              <input name="role" required />
            </label>
            <label>
              City
              <input name="city" autoComplete="address-level2" required />
            </label>
            <label>
              Interest
              <select name="interest" required>
                <option value="">Choose one</option>
                {audiences.map(([h]) => (
                  <option key={h}>{h}</option>
                ))}
              </select>
            </label>
          </>
        ) : (
          <>
            <label>
              Organisation
              <input name="organisation" autoComplete="organization" required />
            </label>
            <label>
              Sector
              <input name="sector" required />
            </label>
            <label>
              Country
              <input name="country" autoComplete="country-name" required />
            </label>
            <label className="full">
              Message
              <textarea name="message" rows={5} required />
            </label>
          </>
        )}
        <button className="company-button" type="submit">
          {labs ? "Book a free demo session" : "Request an assessment"}{" "}
          <Arrow />
        </button>
        <small className="full">
          Uses your email app. No form data is stored on this website.
        </small>
      </form>
    </section>
  );
}

export function ProductsPage() {
  return (
    <div className="company-page">
      <SEO
        title="Products | HamsaTech"
        description="Explore human-centred products from HamsaTech, including Astra performance intelligence."
        path="/products"
      />
      <section className="company-hero inner">
        <p className="company-kicker">HamsaTech Products</p>
        <h1>Technology designed around human understanding.</h1>
        <p className="company-lede">
          Products that connect intelligent systems with clearer choices, better
          outcomes and human agency.
        </p>
      </section>
      <section className="company-section product-showcase">
        <div>
          <p className="company-kicker">Featured product</p>
          <h2>Astra</h2>
          <p className="wide-copy">
            Human-centred performance intelligence that brings psychology,
            biosignals and outcomes into a clearer picture.
          </p>
          <div className="company-actions">
            <Button to="/astra">Discover Astra</Button>
            <Button to="/platform" light>
              Explore the platform
            </Button>
          </div>
        </div>
        <img src="/logo-mark-384.png" alt="Astra by HamsaTech" />
      </section>
      <section className="company-section pale">
        <p className="company-kicker">Product roadmap</p>
        <h2>More empathetic AI products are taking shape.</h2>
        <p className="placeholder">[New product announcements coming soon]</p>
      </section>
    </div>
  );
}
export function AstraPage() {
  return (
    <div className="company-page">
      <SEO
        title="Astra | HamsaTech"
        description="Discover Astra, HamsaTech’s human-centred performance intelligence product."
        path="/astra"
      />
      <section className="company-hero inner astra">
        <p className="company-kicker">A HamsaTech product</p>
        <h1>Astra</h1>
        <p className="company-lede">
          Human-centred performance intelligence that brings psychology,
          biosignals and outcomes into a clearer picture.
        </p>
        <Button to="/platform" light>
          Explore the Astra platform
        </Button>
      </section>
      <section className="company-section">
        <p className="company-kicker">Built around the person</p>
        <h2>See patterns. Understand what matters. Choose the next move.</h2>
        <p className="wide-copy">
          Explore Astra’s platform, use cases, methodology and sign-in
          experience.
        </p>
        <div className="company-actions">
          <Button to="/usecases">View use cases</Button>
          <Button to="/howitworks" light>
            How it works
          </Button>
        </div>
      </section>
    </div>
  );
}

type Article = {
  title: string;
  summary: string;
  read: string;
  sections: Array<[string, string]>;
};
const articles: Record<string, Article> = {
  "ai-governance-assessment-guide": {
    title: "What a useful AI governance assessment should reveal",
    summary:
      "A practical assessment goes beyond policy review. It shows where AI is used, who owns the risk and whether controls produce evidence.",
    read: "6 min read",
    sections: [
      [
        "Start with decisions, not documents",
        "The assessment should clarify which AI decisions matter, who is affected and what could go wrong. Policies are useful, but operating evidence tells you whether governance is real.",
      ],
      [
        "Build a complete-enough inventory",
        "Map production systems, pilots, embedded vendor features and employee-led tools. Record purpose, owner, data, affected people, vendors and current controls.",
      ],
      [
        "Test the control chain",
        "Look for the path from risk identification to approval, monitoring, incident response and retirement. Each step needs an owner and evidence.",
      ],
      [
        "End with priorities",
        "Translate findings into a risk-ranked 30–60–90 day plan. A useful report makes the next decision easier, not merely the problem more visible.",
      ],
    ],
  },
  "building-ai-inventory-risk-register": {
    title: "How to build an AI inventory that becomes a risk register",
    summary:
      "An AI inventory should be a living management tool—not a spreadsheet that is complete only on the day it is published.",
    read: "7 min read",
    sections: [
      [
        "Define what counts as AI",
        "Set an inclusion rule that covers models, AI-enabled applications, vendor features, pilots and material employee use.",
      ],
      [
        "Capture business context",
        "Technical model details are not enough. Record the use case, decision supported, accountable owner, users, affected groups and fallback process.",
      ],
      [
        "Add proportionate risk fields",
        "Screen for impact, autonomy, sensitive data, explainability, third parties and human oversight. Use the answers to determine review depth.",
      ],
      [
        "Create an update trigger",
        "Procurement, deployment, material change and retirement should all update the inventory. Ownership and review dates keep it alive.",
      ],
    ],
  },
  "30-60-90-ai-governance-plan": {
    title: "A 30–60–90 day plan after an AI governance assessment",
    summary:
      "Turn assessment findings into sequenced work that creates visibility first, then controls, then a repeatable operating rhythm.",
    read: "5 min read",
    sections: [
      [
        "Days 1–30: establish visibility",
        "Confirm executive ownership, validate the AI inventory, agree risk tiers and address any urgent unmanaged use cases.",
      ],
      [
        "Days 31–60: put controls into workflows",
        "Embed review gates in procurement and delivery. Define model and vendor review, documentation expectations, escalation and incident handling.",
      ],
      [
        "Days 61–90: make governance repeatable",
        "Launch reporting, train control owners, test evidence quality and set the next review cycle.",
      ],
      [
        "Measure useful progress",
        "Track inventory coverage, review completion, overdue actions, exceptions and incidents. Avoid metrics that reward paperwork without reducing risk.",
      ],
    ],
  },
};
function ArticleCards() {
  return (
    <div className="company-grid three">
      {Object.entries(articles).map(([slug, a]) => (
        <article className="insight-card" key={slug}>
          <span>{a.read}</span>
          <h3>{a.title}</h3>
          <p>{a.summary}</p>
          <Link to={`/insights/${slug}`}>
            Read article <Arrow />
          </Link>
        </article>
      ))}
    </div>
  );
}
export function InsightsPage() {
  return (
    <div className="company-page">
      <SEO
        title="AI Governance Insights | HamsaTech"
        description="Practical articles on AI governance assessments, inventories, risk registers and operating controls."
        path="/insights"
      />
      <section className="company-hero inner">
        <p className="company-kicker">Insights</p>
        <h1>Practical thinking for responsible AI.</h1>
        <p className="company-lede">
          Clear guidance for leaders and teams turning AI governance principles
          into everyday decisions.
        </p>
      </section>
      <section className="company-section">
        <p className="company-kicker">Latest articles</p>
        <h2>Start with the governance work that matters.</h2>
        <ArticleCards />
      </section>
    </div>
  );
}
export function ArticlePage() {
  const { slug = "" } = useParams();
  const a = articles[slug];
  if (!a) return <Navigate to="/insights" replace />;
  return (
    <div className="company-page">
      <SEO
        title={`${a.title} | HamsaTech`}
        description={a.summary}
        path={`/insights/${slug}`}
      />
      <article className="article-page">
        <header>
          <Link to="/insights">← All insights</Link>
          <p className="company-kicker">AI Governance · {a.read}</p>
          <h1>{a.title}</h1>
          <p className="company-lede">{a.summary}</p>
        </header>
        <div className="article-body">
          {a.sections.map(([h, p]) => (
            <section key={h}>
              <h2>{h}</h2>
              <p>{p}</p>
            </section>
          ))}
          <aside>
            <h2>Need a clearer view of your AI risk?</h2>
            <p>
              HamsaTech provides practical, evidence-led AI governance
              assessments.
            </p>
            <Button to="/ai-governance">Explore assessments</Button>
          </aside>
          <small>Educational information only; not legal advice.</small>
        </div>
      </article>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="company-page">
      <SEO
        title="Contact HamsaTech"
        description="Talk to HamsaTech about AI learning, governance consulting, partnerships or products."
        path="/contact"
      />
      <section className="company-hero inner">
        <p className="company-kicker">Contact</p>
        <h1>Let’s make AI more useful, responsible and human.</h1>
        <p className="company-lede">
          Tell us whether you’re exploring learning, governance consulting, a
          partnership or a product.
        </p>
      </section>
      <section className="company-section form-section">
        <div>
          <p className="company-kicker">Get in touch</p>
          <h2>Start a conversation.</h2>
          <p>
            Email us at{" "}
            <a href="mailto:contact@hamsatech.ai">contact@hamsatech.ai</a>.
          </p>
        </div>
        <form
          action="mailto:contact@hamsatech.ai"
          method="post"
          encType="text/plain"
        >
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label className="full">
            Interest
            <select name="interest" required>
              <option value="">Choose one</option>
              <option>AI Labs</option>
              <option>AI Governance Consulting</option>
              <option>Products / Astra</option>
              <option>Partnership</option>
              <option>Other</option>
            </select>
          </label>
          <label className="full">
            Message
            <textarea name="message" rows={6} required />
          </label>
          <button className="company-button" type="submit">
            Send message <Arrow />
          </button>
          <small className="full">
            Uses your email app. No form data is stored on this website.
          </small>
        </form>
      </section>
    </div>
  );
}
