import { Link } from "react-router";
import { ADMIN_URL, NAV_LINKS } from "../movies";

export default function Footer() {
  return (
    <footer className="ss-footer">
      <div className="container">
        <Link to="/" className="ss-footer-wordmark">
          <img src="/SilverScreenLogoTheatre.png" alt="" width={44} height={44} />
          SilverScreen
        </Link>
        <p className="ss-footer-tagline">Movies, reviews and what's playing now.</p>

        <nav className="ss-footer-links" aria-label="Footer">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} to={link.show ? `/?show=${link.show}` : "/"} className="ss-subnav-link">
              {link.label}
            </Link>
          ))}
          <a href={ADMIN_URL} className="ss-subnav-link" target="_blank" rel="noreferrer">
            Admin
          </a>
        </nav>

        <div className="ss-footer-legal">&copy; 2026 SilverScreen. All rights reserved.</div>
      </div>
    </footer>
  );
}