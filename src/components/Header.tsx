import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { Offcanvas } from "react-bootstrap";
import { NAV_LINKS } from "../movies";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const onHome = location.pathname === "/";
  const search = onHome ? params.get("q") ?? "" : "";
  const show = params.get("show") ?? "";

  // Shrink the header once the page is scrolled, like Stereogum
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The search text lives in the URL (?q=...), so Home can read it.
  // Searching from a movie page takes you back to Home.
  function onSearch(value: string) {
    const next = new URLSearchParams(onHome ? params : undefined);
    if (value) next.set("q", value);
    else next.delete("q");
    const qs = next.toString();
    navigate({ pathname: "/", search: qs ? `?${qs}` : "" }, { replace: onHome });
  }

  const linkTo = (s: string) => (s ? `/?show=${s}` : "/");
  const isActive = (s: string) => onHome && show === s;

  return (
    <header className={`ss-masthead ${compact ? "is-compact" : ""}`}>
      <div className="ss-masthead-inner">
        <button className="ss-menu-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <span className="ss-burger">
            <span />
            <span />
            <span />
          </span>
          <span className="ss-menu-label">Menu</span>
        </button>

        <Link to="/" className="ss-wordmark">
          <img src="/SilverScreenLogoTheatre.png" alt="" className="ss-wordmark-logo" />
          <span>SilverScreen</span>
        </Link>

        <div className="ss-masthead-actions">
          <input
            type="search"
            className="ss-search-pill"
            placeholder="Search movies"
            aria-label="Search movies"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>

      <nav className="ss-subnav" aria-label="Browse">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            to={linkTo(link.show)}
            className={`ss-subnav-link ${isActive(link.show) ? "active" : ""}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Slide-out menu */}
      <Offcanvas show={menuOpen} onHide={() => setMenuOpen(false)} className="ss-offcanvas">
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title className="ss-offcanvas-title">SilverScreen</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <input
            type="search"
            className="ss-search-pill w-100 mb-4"
            placeholder="Search movies"
            aria-label="Search movies"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
          <div className="ss-label mb-2">Browse</div>
          <ul className="ss-offcanvas-list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  to={linkTo(link.show)}
                  className={isActive(link.show) ? "active" : ""}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Offcanvas.Body>
      </Offcanvas>
    </header>
  );
}