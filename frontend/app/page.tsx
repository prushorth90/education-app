import { BackendStatus } from "@/components/BackendStatus";

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Your learning, made clearer</p>
          <h1>StudyPath</h1>
          <p className="tagline">Learn smarter. Focus on what matters.</p>
          <p className="description">
            StudyPath helps students understand what they know, identify what
            they don&apos;t, and build personalized study plans.
          </p>
          <div className="actions">
            <a className="button" id="get-started" href="/register">
              Get Started
            </a>
            <a className="button button-secondary" id="sign-in" href="/login">
              Sign In
            </a>
          </div>
          <BackendStatus />
        </div>

        <div className="path-visual" aria-hidden="true">
          <div className="visual-label">Today&apos;s path</div>
          <div className="path-line" />
          <div className="path-step path-step-one">
            <span>01</span>
            <strong>Discover</strong>
          </div>
          <div className="path-step path-step-two">
            <span>02</span>
            <strong>Focus</strong>
          </div>
          <div className="path-step path-step-three">
            <span>03</span>
            <strong>Progress</strong>
          </div>
        </div>
      </section>
    </main>
  );
}