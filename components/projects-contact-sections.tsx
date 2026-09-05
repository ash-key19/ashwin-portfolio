import { Reveal } from "./reveal";

type Project = {
  title: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  codeUrl: string;
};

const PROJECTS: Project[] = [
  {
    title: "EdgeVision PCB Guardian",
    description:
      "Automated PCB defect inspection: a YOLOv8n detector (ONNX runtime), an image-quality gate, and a risk-fusion engine turn a photo of a board into a PASS / REVIEW / REJECT call. Found and fixed a real bug during validation — the risk math made it mathematically impossible for some defect classes to ever fail inspection, regardless of detection confidence.",
    stack: ["YOLOv8n", "ONNX Runtime", "FastAPI", "OpenCV", "Render", "Vercel"],
    liveUrl: "https://edgevision-pcb-frontend.vercel.app/",
    codeUrl: "https://github.com/ash-key19/edgevision-pcb-backend",
  },
  {
    title: "FactoryMind AI",
    description:
      "Predictive maintenance for turbofan engines: an LSTM model trained on NASA's CMAPSS dataset predicts remaining useful life (RUL), served through a FastAPI inference endpoint. Rebuilt the training pipeline after catching several bugs in an earlier notebook version — including feature leakage from cycle-count columns and a hardcoded input shape — before landing on a final model scoring 13.54 RMSE on the official FD001 test set.",
    stack: ["LSTM", "TensorFlow/Keras", "scikit-learn", "FastAPI", "NASA CMAPSS", "Render"],
    liveUrl: "https://factorymind-ai-2esb.onrender.com/",
    codeUrl: "https://github.com/ash-key19/factorymind-ai",
  },
];

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="section"
      aria-labelledby="projects-heading"
    >
      <div
        className="section-bg"
        aria-hidden="true"
        style={{ backgroundImage: "url(/images/Projects_bg_desktop.png)" }}
      />
      <span className="section-index" aria-hidden="true">
        03
      </span>
      <div className="section-inner">
        <Reveal>
          <p className="section-eyebrow">Selected Work</p>
          <h2 id="projects-heading" className="section-heading">
            A few things I&apos;m building.
          </h2>
        </Reveal>

        <div className="project-list" style={{ marginTop: "3rem" }}>
          {PROJECTS.map((project, i) => (
            <Reveal key={project.title} delay={i * 100}>
              <div className="project-row">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="nav-link"
                      >
                        Live demo
                      </a>
                    )}
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="nav-link"
                    >
                      Code
                    </a>
                  </div>
                </div>
                <p className="project-desc">{project.description}</p>
                <p className="project-stack">{project.stack.join(" · ")}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="section-body" style={{ marginTop: "2.4rem" }}>
            More on GitHub — new projects get added here as they ship.
          </p>
          <a
            href="https://github.com/ash-key19"
            target="_blank"
            rel="noreferrer"
            className="cta-btn"
            style={{ marginTop: "1.2rem" }}
          >
            View GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section"
      aria-labelledby="contact-heading"
    >
      <div
        className="section-bg"
        aria-hidden="true"
        style={{ backgroundImage: "url(/images/Contact_bg_desktop.png)" }}
      />
      <span className="section-index" aria-hidden="true">
        04
      </span>
      <div className="section-inner">
        <Reveal>
          <p className="section-eyebrow">Contact</p>
          <h2 id="contact-heading" className="section-heading">
            Let&apos;s build something worth shipping.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="section-body" style={{ marginTop: "1.6rem" }}>
            Open to opportunities in AI, Machine Learning, and Software
            Engineering. Reach out — I reply fast.
          </p>

          <div
            style={{
              marginTop: "2rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "1.5rem",
            }}
          >
            <a
              href="mailto:ashwinsudha077@gmail.com"
              className="cta-btn"
            >
              ashwinsudha077@gmail.com
            </a>

            <a
              href="https://github.com/ash-key19"
              target="_blank"
              rel="noreferrer"
              className="nav-link"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/ashwin-s-93a255361"
              target="_blank"
              rel="noreferrer"
              className="nav-link"
            >
              LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
