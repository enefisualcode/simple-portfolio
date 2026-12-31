import Link from "next/link";

export function SiteFooter() {
  return <footer className="s-footer">
    <div className="s-footer-inner">
      <div className="s-footer-about">
        <b>Nanda Nabil Falah</b>
        <p>Helping small businesses go digital and integrating AI into companies.</p>
      </div>
      <nav aria-label="Footer">
        <h2>Explore</h2>
        <Link href="/">Home</Link>
        <Link href="/#portfolio">Projects</Link>
      </nav>
      <div>
        <h2>Contact</h2>
        <a href="https://wa.me/6281292231528" target="_blank" rel="noreferrer">WhatsApp</a>
        <a href="https://github.com/enefisualcode" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </div>
    <p className="s-footer-copy">© {new Date().getFullYear()} Nanda Nabil Falah</p>
  </footer>;
}
