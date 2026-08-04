import { Reveal } from "./reveal";

const SKILL_GROUPS: { label: string; items: string[] }[] = [
  {
    label: "Languages",
    items: ["Python", "JavaScript", "SQL"],
  },
  {
    label: "AI / ML",
    items: [
      "NumPy, Pandas, scikit-learn",
      "TensorFlow, Keras",
      "Deep Learning (CNNs)",
      "Data Preprocessing & Pipelines",
    ],
  },
  {
    label: "Backend",
    items: ["Flask", "FastAPI", "REST API Development"],
  },
  {
    label: "Tooling",
    items: ["Git", "GitHub"],
  },
];

const INTERESTS = [
  "Cybersecurity",
  "Ethical Hacking",
  "Intelligent Systems",
  "Secure Software Development",
];

export function SkillsSection() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div
        className="section-bg"
        aria-hidden="true"
        style={{ backgroundImage: "url(/images/Skills_bg_desktop.png)" }}
      />
      <span className="section-index" aria-hidden="true">02</span>
      <div className="section-inner">
        <Reveal>
          <p className="section-eyebrow">Skills</p>
          <h2 id="skills-heading" className="section-heading">
            What I build with.
          </h2>
        </Reveal>

        <div
          className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
          style={{ marginTop: "3rem" }}
        >
          {SKILL_GROUPS.map((group, i) => (
            <Reveal key={group.label} delay={i * 80}>
              <div>
                <p className="skill-col-label">{group.label}</p>
                <ul className="skill-list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {group.items.map((item) => (
                    <li key={item} className="skill-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={320}>
          <p
            className="fact-key"
            style={{
              marginTop: "3.5rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              letterSpacing: "0.05em",
              color: "rgba(30, 30, 50, 0.4)",
            }}
          >
            ALSO EXPLORING —{" "}
            <span style={{ color: "rgba(30, 30, 50, 0.62)" }}>
              {INTERESTS.join(" · ")}
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
