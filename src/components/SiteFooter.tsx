import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link href="/" className="footer-wordmark">
            BLOX DESIGN
            <br />
            <span>WORLD / ALEX</span>
          </Link>
          <p>
            Neon Racer Tycoon, Snow Removal Simulator,
            <br />
            and free tuning calculators.
          </p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">LINKS</span>
          <Link href="/worlds">Games & prototypes</Link>
          <Link href="/tools">Calculators</Link>
          <Link href="/guides">Guides</Link>
        </div>
        <div className="footer-links">
          <span className="eyebrow">CONTACT</span>
          <Link href="/studio#contact">Studio contact</Link>
          <a href="mailto:hello@bloxdesignworld.com">hello@bloxdesignworld.com</a>
          <span className="footer-status">
            <i /> Live builds & tools
          </span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Alex / Blox Design World</span>
        <span>Independent creator site. Not affiliated with Roblox Corporation.</span>
      </div>
    </footer>
  );
}
