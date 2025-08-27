export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-card">
        <span className="pill">
          <i className="bx bx-bulb"></i> 🎓 MCA Student | Aspiring Software Developer
        </span>

        <h1 className="display">
          Hi, I’m{" "}
          <span style={{ color: "var(--brand)" }}>
            Arijit Kundu 👋
          </span>
        </h1>

        <h3>I craft scalable, reliable, and user-friendly software solutions.</h3>

        <p className="lead">
          Pursuing MCA @ KIIT | Exploring Code Review Automation, OS Concepts, and Java Development
          to build reliable, scalable systems.
          <br />
          Browse through my selected projects and verified certificates to see my work in action.
        </p>

        <div className="hero-cta">
          <a className="btn" href="#projects">
            <i className="bx bx-rocket"></i> Explore Projects
          </a>
          <a
            className="btn ghost"
            href="https://drive.google.com/file/d/1dv6RZN3lngDb-7rEO09sPJz-PbL7PMsC/view?usp=sharing"
            download
          >
            <i className="bx bx-download"></i> Get My Resume
          </a>
        </div>
      </div>

      <div className="avatar hero-card">
        <img
          alt="Portrait"
          src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop"
        />
      </div>
    </section>
  );
}
