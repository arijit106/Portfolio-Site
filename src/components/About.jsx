export default function About() {
  return (
    <section id="about">
      <div className="section-head">
        <div>
          <div className="section-title">About</div>
          <div className="section-sub">Who I am and what I do.</div>
        </div>
      </div>

      <div
        className="grid"
        style={{ gridTemplateColumns: "1.2fr .8fr", alignItems: "start" }}
      >
        <article className="hero-card">
          <h3 style={{ margin: "0 0 .6rem 0" }}>A quick intro</h3>
          <p>
            I’m Arijit Kundu (Roll 2470072), currently in my 3rd semester of MCA
            at KIIT. I enjoy building practical, user-focused products,
            including a Stock Market Analysis App and an AI Question Paper
            Generator. My strengths lie in Java, Python, and front-end
            development fundamentals.
          </p>
          <div className="tags" style={{ marginTop: ".6rem" }}>
            <span className="tag">Java</span>
            <span className="tag">Python</span>
            <span className="tag">HTML</span>
            <span className="tag">CSS</span>
            <span className="tag">JS</span>
            <span className="tag">FastAPI</span>
            <span className="tag">MySQL</span>
          </div>
        </article>

        <aside className="hero-card">
          <h3 style={{ margin: "0 0 .6rem 0" }}>Quick Facts</h3>
          <ul style={{ margin: ".2rem 0 0 1rem", padding: 0 }}>
            <li>💼 1 Year Experience at Kotak Life</li>
            <li>🌱 Passionate about building usable, real-world software</li>
            <li>📍 Based in India</li>
          </ul>
          <div className="hero-cta">
            <a className="btn" href="mailto:arijitkundu135@gmail.com">
              <i className="bx bx-envelope"></i> Email
            </a>
            <a className="btn" href="https://linkedin.com/in/arijit" target="_blank" rel="noreferrer">
              <i className="bx bx-linkedin"></i> LinkedIn
            </a>
            <a className="btn" href="https://github.com/arijit106" target="_blank" rel="noreferrer">
              <i className="bx bxl-github"></i> GitHub
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
