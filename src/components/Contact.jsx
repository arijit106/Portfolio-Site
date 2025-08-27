export default function Contact() {
  return (
    <section id="contact">
      <div className="section-head">
        <div>
          <div className="section-title">Contact</div>
          <div className="section-sub">Let’s collaborate or just say hi.</div>
        </div>
      </div>

      <div className="hero-card">
        <form
          className="grid"
          style={{ gridTemplateColumns: "repeat(2,1fr)" }}
        >
          <label>
            Full Name
            <input
              required
              name="name"
              placeholder="Your name"
              style={{ width: "100%" }}
            />
          </label>

          <label>
            Email
            <input
              required
              name="email"
              type="email"
              placeholder="you@example.com"
              style={{ width: "100%" }}
            />
          </label>

          <label style={{ gridColumn: "1 / -1" }}>
            Message
            <textarea
              required
              name="msg"
              placeholder="Write your message..."
              rows="4"
              style={{ width: "100%" }}
            ></textarea>
          </label>

          <div className="hero-cta" style={{ gridColumn: "1 / -1" }}>
            <button className="btn" type="submit">
              <i className="bx bx-send"></i> Send
            </button>
            <a
              className="btn ghost"
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
            >
              <i className="bx bxl-whatsapp"></i> WhatsApp
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
