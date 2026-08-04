import { Reveal } from "./reveal";

export function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div
        className="section-bg"
        aria-hidden="true"
        style={{ backgroundImage: "url(/images/About_bg_desktop.png)" }}
      />
      <span className="section-index" aria-hidden="true">01</span>
      <div className="section-inner">
        <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <div>
            <Reveal>
              <p className="section-eyebrow">About</p>
              <h2 id="about-heading" className="section-heading">
                Intelligent systems, built with a security-first eye.
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="section-body" style={{ marginTop: "1.6rem" }}>
                I&apos;m a third-year Computer Science &amp; Engineering
                undergraduate specializing in Artificial Intelligence and
                Machine Learning at Jeppiaar Engineering College, Chennai.
                My focus is on architecting scalable, data-driven systems —
                with cybersecurity and ethical hacking as a constant second
                lens on how I build.
              </p>
              <p
                className="section-body"
                style={{ marginTop: "1.1rem" }}
              >
                Outside coursework, I run a small freelance web development
                practice for local businesses, and spend most of my time
                shipping projects rather than just studying them.
              </p>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <dl className="fact-list">
              <div className="fact-row">
                <dt className="fact-key">Location</dt>
                <dd className="fact-value">Chennai, India</dd>
              </div>
              <div className="fact-row">
                <dt className="fact-key">Education</dt>
                <dd className="fact-value">
                  B.E. CSE (AI &amp; ML), Jeppiaar Engineering College
                  <br />
                  2024 – 2028
                </dd>
              </div>
              <div className="fact-row">
                <dt className="fact-key">Focus</dt>
                <dd className="fact-value">
                  AI / ML Engineering, Cybersecurity
                </dd>
              </div>
              <div className="fact-row">
                <dt className="fact-key">Track</dt>
                <dd className="fact-value">
                  Research &amp; product roles, not campus placement
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
