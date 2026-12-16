export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-inner">
        <h2>Get in touch</h2>
        <p>
          Email:{" "}
          <a href="mailto:you@example.com">you@example.com</a>{" "}
          &nbsp;·&nbsp; GitHub:{" "}
          <a href="https://github.com/MNouman00" target="_blank" rel="noreferrer">
            MNouman00
          </a>
        </p>
        <p className="muted">© {new Date().getFullYear()} Muhammad Nouman</p>
      </div>
    </footer>
  );
}