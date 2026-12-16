export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <p className="eyebrow">Hello, I'm</p>
        <h1>Muhammad Nouman</h1>
        <p className="hero-subtitle">
          Full Stack Developer — building modern web applications with React, Next.js,
          Django, Python, and PostgreSQL.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a
            href="https://github.com/MNouman00"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}