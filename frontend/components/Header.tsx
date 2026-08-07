import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="StudyPath home">
        <span className="brand-mark" aria-hidden="true">
          S
        </span>
        StudyPath
      </Link>
      <nav aria-label="Primary navigation">
        <Link className="header-link" href="/login">
          Sign In
        </Link>
        <Link className="button button-small" href="/register">
          Get Started
        </Link>
      </nav>
    </header>
  );
}