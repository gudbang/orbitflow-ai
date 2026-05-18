const statCards = [
  { label: "Agent lanes", value: "12", note: "research, routing, risk, execution" },
  { label: "Chain coverage", value: "4", note: "ETH, Base, Solana, BNB" },
  { label: "Ops protocol", value: "5-step", note: "verify → simulate → confirm → act → report" },
  { label: "Interface mode", value: "Live", note: "terminal, panels, proof cards" },
];

const workflow = [
  {
    stage: "01",
    title: "Intent capture",
    body: "The operator writes one sentence. OrbitFlow turns that into a scoped action with typed constraints before any model call happens.",
  },
  {
    stage: "02",
    title: "Model routing",
    body: "MiMo handles long reasoning, short-form classification, and multimodal context through a capability router instead of a single hard-coded path.",
  },
  {
    stage: "03",
    title: "Tool execution",
    body: "Reads from explorers, DEX data, wallets, and alert sinks stay isolated so the system knows exactly what was called and why.",
  },
  {
    stage: "04",
    title: "Risk gate",
    body: "Mutable actions must pass sanity checks, dry-run simulation, and manual confirmation. The interface makes the safety path visible.",
  },
  {
    stage: "05",
    title: "Operator recap",
    body: "Every run ends with a compact recap: what was observed, what changed, what needs a human decision next.",
  },
];

const surfaces = [
  ["Signal Radar", "Monitor token momentum, wallet clusters, and market posture in one place."],
  ["Execution Console", "A pseudo-terminal hero that shows how prompts, tools, and recaps flow together."],
  ["Strategy Drafts", "Turn a plain-English goal into a structured action plan with guardrails and checkpoints."],
  ["Proof Stack", "Highlight GitHub, public architecture, feature scope, and submission evidence without feeling like a pitch deck."],
  ["Alert Routes", "Show how Telegram, Discord, and email summaries fit into the same typed workflow system."],
  ["Model Ledger", "Explain why MiMo is the primary model layer and where lighter or multimodal paths fit."],
];

const proof = [
  "Distinct brand and copy — not reusing Cipherwork naming or positioning.",
  "Built as a clean Next.js landing page with a repo-ready structure.",
  "Includes .gitignore, README, and a submission helper document.",
  "Designed to be pushed directly to GitHub and deployed later on Vercel.",
];

export default function Home() {
  return (
    <main className="page-shell" id="top">
      <div className="bg-orb orb-one" />
      <div className="bg-orb orb-two" />
      <div className="bg-grid" />

      <header className="site-header">
        <div className="brand-row">
          <div>
            <div className="eyebrow">OrbitFlow / MiMo concept build</div>
            <div className="brand-mark">ORBITFLOW</div>
          </div>
          <nav className="top-nav">
            <a href="#system">System</a>
            <a href="#surfaces">Surfaces</a>
            <a href="#proof">Proof</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <div className="pill-row">
            <span className="pill pill-primary">Built for MiMo contributor-style applications</span>
            <span className="pill pill-ghost">Brand-safe alternate identity</span>
          </div>
          <h1>
            Run Web3 operations
            <br />
            with an AI command layer.
          </h1>
          <p className="hero-text">
            OrbitFlow is a distinct landing-page concept inspired only by the overall quality bar of
            Cipherwork — not its name, copy, or identity. The site frames MiMo as the reasoning
            core behind a safer, operator-first workflow for research, monitoring, and controlled
            execution.
          </p>
          <div className="hero-actions">
            <a className="button button-solid" href="#proof">View proof stack</a>
            <a className="button button-outline" href="#system">See the workflow</a>
          </div>
          <div className="hero-meta">
            <span>AI-native operator UX</span>
            <span>MiMo-first routing</span>
            <span>Submission-ready structure</span>
          </div>
        </div>

        <div className="hero-panel">
          <div className="terminal-card">
            <div className="terminal-top">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="terminal-title">orbitflow / session.preview</span>
            </div>
            <div className="terminal-body">
              <div className="terminal-line"><span className="prompt">&gt;</span> monitor Base narratives with highest wallet acceleration</div>
              <div className="terminal-line soft">route.intent() → mimo.reasoning</div>
              <div className="terminal-line soft">tools.fetch() → wallets, dex, social, alerts</div>
              <div className="terminal-line soft">risk_gate() → simulate before any mutable action</div>
              <div className="terminal-line result">summary: 3 narratives heating up, 1 needs manual review, 0 actions broadcast</div>
            </div>
          </div>
          <div className="side-panel">
            <div className="mini-card">
              <span className="mini-label">Primary model</span>
              <strong>MiMo V2.5 Pro</strong>
              <p>Reasoning-heavy orchestration and structured operator recaps.</p>
            </div>
            <div className="mini-card accent">
              <span className="mini-label">Why this page exists</span>
              <strong>Distinct public proof</strong>
              <p>A different brand wrapper for GitHub + application screenshots.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        {statCards.map((item) => (
          <article className="stat-card" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <p>{item.note}</p>
          </article>
        ))}
      </section>

      <section className="content-section" id="system">
        <div className="section-heading">
          <span className="section-kicker">System</span>
          <h2>A visible workflow, not a black box.</h2>
          <p>
            The page is built to communicate execution discipline: clear routing, typed tools,
            explicit safety gates, and concise operator recaps.
          </p>
        </div>
        <div className="workflow-grid">
          {workflow.map((item) => (
            <article className="workflow-card" key={item.stage}>
              <span className="stage-no">{item.stage}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="surfaces">
        <div className="section-heading split">
          <div>
            <span className="section-kicker">Surfaces</span>
            <h2>Six product surfaces for the story.</h2>
          </div>
          <p>
            Instead of copying the original layout 1:1, OrbitFlow uses a denser modular grid with a
            more boardroom-style presentation.
          </p>
        </div>
        <div className="surface-grid">
          {surfaces.map(([title, body]) => (
            <article className="surface-card" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="proof">
        <div className="proof-wrap">
          <div className="section-heading compact">
            <span className="section-kicker">Proof stack</span>
            <h2>What this repo is ready to show.</h2>
          </div>
          <div className="proof-card">
            <ul>
              {proof.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section faq-section" id="faq">
        <div className="section-heading compact">
          <span className="section-kicker">FAQ</span>
          <h2>Quick answers for the application flow.</h2>
        </div>
        <div className="faq-grid">
          <article>
            <h3>Is this the same project as Cipherwork?</h3>
            <p>No. Cipherwork was used only as a design-quality reference. OrbitFlow has its own brand, copy, structure, and proof framing.</p>
          </article>
          <article>
            <h3>Can this be pushed directly to GitHub?</h3>
            <p>Yes. The repo already includes Next.js structure, README, docs, and a clean .gitignore for publishing.</p>
          </article>
          <article>
            <h3>Can it be deployed later?</h3>
            <p>Yes. It is intentionally lightweight and Vercel-friendly, so deployment can be added after the GitHub push.</p>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <div>
          <div className="brand-mark small">ORBITFLOW</div>
          <p>Distinct MiMo application microsite concept for public GitHub proof.</p>
        </div>
        <a className="button button-outline" href="#top">Back to top</a>
      </footer>
    </main>
  );
}
