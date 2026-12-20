import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div><Link href="/" className="footer-wordmark">BLOX DESIGN<br/><span>WORLD / ALEX</span></Link><p>Small worlds. Clear systems.<br/>Built one test at a time.</p></div>
        <div className="footer-links"><span className="eyebrow">TAKE THE SHORTCUT</span><Link href="/worlds">World index</Link><Link href="/tools">Progression tools</Link><Link href="/guides">Field notes</Link></div>
        <div className="footer-links"><span className="eyebrow">SAY HELLO</span><Link href="/studio#contact">Studio contact</Link><a href="mailto:hello@bloxdesignworld.com">hello@bloxdesignworld.com</a><span className="footer-status"><i /> Archive is in draft</span></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Alex / Blox Design World</span><span>Independent creator archive and utility site. Not affiliated with Roblox Corporation.</span></div>
    </footer>
  );
}
