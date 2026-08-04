import { Reveal } from "./reveal";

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

        <Reveal delay={100}>
          <p
            className="section-body"
            style={{ marginTop: "1.6rem" }}
          >
            This section is still being written up — in the meantime, the
            code is public.
          </p>
          <a
            href="https://github.com/ash-key19"
            target="_blank"
            rel="noreferrer"
            className="cta-btn"
            style={{ marginTop: "1.8rem" }}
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
