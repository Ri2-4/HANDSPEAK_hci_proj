
import { Link } from "react-router-dom";
import "../styles/home.css";

const FEATURES = [
  {
    icon: "✋",
    title: "Gesture Recognition",
    description:
      "Use six intuitive hand gestures to control your video playback without touching your keyboard or mouse.",
  },
  {
    icon: "⚡",
    title: "Real-Time Feedback",
    description:
      "See detected gestures, recognition confidence and triggered commands instantly.",
  },
  {
    icon: "▶",
    title: "Smart Video Controls",
    description:
      "Play, pause, mute, adjust volume and navigate through videos using simple hand movements.",
  },
  {
    icon: "🔒",
    title: "Privacy First",
    description:
      "Gesture recognition runs locally in your browser without uploading your webcam footage.",
  },
];

const STEPS = [
  {
    number: "01",
    icon: "🎬",
    title: "Load a Video",
    description:
      "Open the Watch page and enter a YouTube video URL.",
  },
  {
    number: "02",
    icon: "📷",
    title: "Enable Your Camera",
    description:
      "Start your webcam and allow camera access to activate gesture recognition.",
  },
  {
    number: "03",
    icon: "✋",
    title: "Show a Gesture",
    description:
      "Perform a supported hand gesture to control your video playback.",
  },
];

const GESTURES = [
  { icon: "🖐️", action: "Play / Pause" },
  { icon: "✊", action: "Mute / Unmute" },
  { icon: "👍", action: "Volume Up" },
  { icon: "👎", action: "Volume Down" },
  { icon: "☝️", action: "Forward 10s" },
  { icon: "🤟", action: "Rewind 10s" },
];

export default function Home() {
  return (
    <main className="home-page">
      {/* Hero section */}
      <section className="home-hero">
        <div className="home-hero-glow" aria-hidden="true" />

        <div className="home-hero-content">
          <span className="home-eyebrow">
            ✦ AI-POWERED GESTURE CONTROL
          </span>

          <h1>
            Your Hands.
            <span className="home-gradient-text">
              Your Controls.
            </span>
          </h1>

          <p className="home-hero-description">
            Experience a new way to watch videos.
            HANDSPEAK transforms simple hand gestures
            into real-time playback commands for an
            intuitive, hands-free experience.
          </p>

          <div className="home-hero-actions">
            <Link
              to="/watch"
              className="home-button home-button-primary"
            >
              <span aria-hidden="true">▶</span>
              Start Watching
            </Link>

            <Link
              to="/guide"
              className="home-button home-button-secondary"
            >
              Gesture Guide
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <p className="home-hero-note">
            No additional hardware required. Just your webcam.
          </p>
        </div>
      </section>

      {/* Project highlights */}
      <section
        className="home-highlights"
        aria-label="Project highlights"
      >
        <div className="home-highlight">
          <strong>6</strong>
          <span>Supported Gestures</span>
        </div>

        <div className="home-highlight">
          <strong>Real-Time</strong>
          <span>AI Recognition</span>
        </div>

        <div className="home-highlight">
          <strong>Hands-Free</strong>
          <span>Video Experience</span>
        </div>
      </section>

      {/* Features section */}
      <section className="home-section">
        <div className="home-section-heading">
          <span className="home-section-label">
            FEATURES
          </span>

          <h2>A smarter way to watch</h2>

          <p>
            Designed to make video interaction more
            natural, intuitive and convenient.
          </p>
        </div>

        <div className="home-feature-grid">
          {FEATURES.map((feature) => (
            <article
              className="home-feature-card"
              key={feature.title}
            >
              <span
                className="home-feature-icon"
                aria-hidden="true"
              >
                {feature.icon}
              </span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Gesture overview */}
      <section className="home-section home-gesture-section">
        <div className="home-section-heading">
          <span className="home-section-label">
            SIMPLE INTERACTIONS
          </span>

          <h2>Six gestures. Complete playback control.</h2>

          <p>
            Learn the supported gestures and control
            your video naturally.
          </p>
        </div>

        <div className="home-gesture-grid">
          {GESTURES.map((gesture) => (
            <div
              className="home-gesture-card"
              key={gesture.action}
            >
              <span
                className="home-gesture-icon"
                aria-hidden="true"
              >
                {gesture.icon}
              </span>

              <span>{gesture.action}</span>
            </div>
          ))}
        </div>

        <Link to="/guide" className="home-text-link">
          Explore all gestures
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      {/* How it works */}
      <section className="home-section">
        <div className="home-section-heading">
          <span className="home-section-label">
            GETTING STARTED
          </span>

          <h2>How it works</h2>

          <p>
            Start controlling your videos in three
            simple steps.
          </p>
        </div>

        <div className="home-steps-grid">
          {STEPS.map((step) => (
            <article
              className="home-step-card"
              key={step.number}
            >
              <div className="home-step-top">
                <span
                  className="home-feature-icon"
                  aria-hidden="true"
                >
                  {step.icon}
                </span>

                <span className="home-step-number">
                  {step.number}
                </span>
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Final call to action */}
      <section className="home-cta">
        <span className="home-section-label">
          EXPERIENCE HANDSPEAK
        </span>

        <h2>Ready to go hands-free?</h2>

        <p>
          Discover a more natural way to interact
          with your videos.
        </p>

        <Link
          to="/watch"
          className="home-button home-button-primary"
        >
          Get Started
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="home-footer-brand">
          HANDSPEAK
        </div>

        <p>Human-Computer Interaction Project</p>

        <p>Developed by Ritu and Priyanshi</p>
      </footer>
    </main>
  );
}
