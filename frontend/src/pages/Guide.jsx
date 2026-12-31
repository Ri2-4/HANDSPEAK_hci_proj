
import { Link } from "react-router-dom";
import "../styles/guide.css";

const GESTURES = [
  {
    id: "01",
    icon: "🖐️",
    name: "Open Palm",
    action: "Play / Pause",
    command: "TOGGLE_PLAY",
    description: "Toggle between playing and pausing the video.",
    instructions: [
      "Extend all five fingers.",
      "Keep your palm facing the camera.",
      "Hold your hand steady until the command is triggered.",
    ],
  },
  {
    id: "02",
    icon: "✊",
    name: "Closed Fist",
    action: "Mute / Unmute",
    command: "TOGGLE_MUTE",
    description: "Toggle the video's audio on or off.",
    instructions: [
      "Curl all four fingers into your palm.",
      "Fold your thumb across your fingers.",
      "Face your curled fingers towards the camera.",
      "Keep your wrist visible and your hand beside your face.",
    ],
  },
  {
    id: "03",
    icon: "👍",
    name: "Thumb Up",
    action: "Volume Up",
    command: "VOLUME_UP",
    description: "Increase the volume by 10 percentage points.",
    instructions: [
      "Curl your four fingers into a fist.",
      "Extend your thumb upwards.",
      "Keep your thumb clearly visible to the camera.",
    ],
  },
  {
    id: "04",
    icon: "👎",
    name: "Thumb Down",
    action: "Volume Down",
    command: "VOLUME_DOWN",
    description: "Decrease the volume by 10 percentage points.",
    instructions: [
      "Curl your four fingers into a fist.",
      "Point your thumb downwards.",
      "Hold your hand steady within the camera frame.",
    ],
  },
  {
    id: "05",
    icon: "☝️",
    name: "Pointing Up",
    action: "Forward 10 Seconds",
    command: "FORWARD",
    description: "Skip forward by 10 seconds in the video.",
    instructions: [
      "Extend your index finger upwards.",
      "Curl your remaining fingers and thumb.",
      "Keep your index finger clearly visible.",
    ],
  },
  {
    id: "06",
    icon: "🤟",
    name: "I Love You",
    action: "Rewind 10 Seconds",
    command: "REWIND",
    description: "Go back by 10 seconds in the video.",
    instructions: [
      "Extend your thumb, index finger and little finger.",
      "Fold your middle and ring fingers.",
      "Face your palm towards the camera.",
    ],
  },
];

const TIPS = [
  {
    icon: "💡",
    title: "Good Lighting",
    description:
      "Use a well-lit environment so the camera can clearly detect your hand. Avoid strong light behind you.",
  },
  {
    icon: "✋",
    title: "Keep Your Hand Visible",
    description:
      "Make sure your fingers, palm and wrist are inside the camera frame.",
  },
  {
    icon: "⏱️",
    title: "Hold Your Gesture Steady",
    description:
      "Maintain the gesture until the system confirms it and triggers the corresponding command.",
  },
  {
    icon: "🔄",
    title: "Release Between Commands",
    description:
      "Relax your hand or move it out of the camera frame briefly before performing another gesture.",
  },
  {
    icon: "👤",
    title: "Use One Hand",
    description:
      "The recognition system is configured to detect one hand at a time.",
  },
  {
    icon: "📷",
    title: "Maintain a Comfortable Distance",
    description:
      "Avoid placing your hand too close to the webcam. Keep enough distance for your entire hand to be visible.",
  },
];

export default function Guide() {
  return (
    <main className="guide-page">
      {/* Guide header */}
      <section className="guide-hero">
        <span className="guide-eyebrow">
          ✦ LEARN THE CONTROLS
        </span>

        <h1>
          Gesture <span>Guide</span>
        </h1>

        <p>
          Master six simple hand gestures and discover
          how to control your videos without touching
          your keyboard or mouse.
        </p>

        <div className="guide-hero-tag">
          6 Gestures · 6 Playback Commands
        </div>
      </section>

      {/* Gesture cards */}
      <section
        className="guide-section"
        aria-labelledby="supported-gestures"
      >
        <div className="guide-section-heading">
          <span className="guide-section-label">
            HAND GESTURES
          </span>

          <h2 id="supported-gestures">
            Learn every gesture
          </h2>

          <p>
            Follow the instructions below to perform
            each gesture correctly.
          </p>
        </div>

        <div className="guide-gesture-grid">
          {GESTURES.map((gesture) => (
            <article
              className="guide-gesture-card"
              key={gesture.id}
            >
              <div className="guide-card-top">
                <span className="guide-gesture-number">
                  GESTURE {gesture.id}
                </span>
              </div>

              <div className="guide-gesture-visual">
                <span
                  className="guide-gesture-emoji"
                  aria-hidden="true"
                >
                  {gesture.icon}
                </span>
              </div>

              <h3>{gesture.name}</h3>

              <span className="guide-action-label">
                {gesture.action}
              </span>

              <p className="guide-gesture-description">
                {gesture.description}
              </p>

              <div className="guide-card-divider" />

              <h4>How to perform</h4>

              <ol className="guide-instructions">
                {gesture.instructions.map((instruction) => (
                  <li key={instruction}>
                    {instruction}
                  </li>
                ))}
              </ol>

              <div className="guide-command">
                <span>System command</span>
                <code>{gesture.command}</code>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Gesture rearming explanation */}
      <section className="guide-rearm-section">
        <div className="guide-section-heading">
          <span className="guide-section-label">
            IMPORTANT
          </span>

          <h2>One gesture. One command.</h2>

          <p>
            HANDSPEAK prevents continuous command
            triggering while you hold a recognized gesture.
          </p>
        </div>

        <div className="guide-rearm-flow">
          <div className="guide-rearm-step">
            <span aria-hidden="true">🖐️</span>
            <h3>Show Gesture</h3>
            <p>Perform a supported gesture.</p>
          </div>

          <span
            className="guide-flow-arrow"
            aria-hidden="true"
          >
            →
          </span>

          <div className="guide-rearm-step">
            <span aria-hidden="true">⚡</span>
            <h3>Command Triggered</h3>
            <p>The corresponding action is executed.</p>
          </div>

          <span
            className="guide-flow-arrow"
            aria-hidden="true"
          >
            →
          </span>

          <div className="guide-rearm-step">
            <span aria-hidden="true">🔄</span>
            <h3>Release and Repeat</h3>
            <p>Remove or relax your hand briefly.</p>
          </div>
        </div>

        <p className="guide-rearm-note">
          Wait until the system is ready before
          performing your next gesture.
        </p>
      </section>

      {/* Recognition tips */}
      <section className="guide-section">
        <div className="guide-section-heading">
          <span className="guide-section-label">
            BEST PRACTICES
          </span>

          <h2>Tips for better recognition</h2>

          <p>
            Get a smoother and more reliable
            gesture control experience.
          </p>
        </div>

        <div className="guide-tips-grid">
          {TIPS.map((tip) => (
            <article
              className="guide-tip-card"
              key={tip.title}
            >
              <span
                className="guide-tip-icon"
                aria-hidden="true"
              >
                {tip.icon}
              </span>

              <div>
                <h3>{tip.title}</h3>
                <p>{tip.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Privacy information */}
      <section className="guide-privacy">
        <span
          className="guide-privacy-icon"
          aria-hidden="true"
        >
          🔒
        </span>

        <div>
          <h3>Your privacy matters</h3>

          <p>
            Gesture recognition takes place locally
            in your browser. Your webcam footage is
            not uploaded by the gesture recognition
            module, and you can stop your camera
            whenever you want.
          </p>
        </div>
      </section>

      {/* Call to action */}
      <section className="guide-cta">
        <span className="guide-section-label">
          PUT IT INTO PRACTICE
        </span>

        <h2>Ready to try these gestures?</h2>

        <p>
          Load a video, enable your camera and
          experience hands-free playback.
        </p>

        <div className="guide-cta-actions">
          <Link
            to="/watch"
            className="guide-button guide-button-primary"
          >
            <span aria-hidden="true">▶</span>
            Start Watching
          </Link>

          <Link
            to="/"
            className="guide-button guide-button-secondary"
          >
            Back to Home
          </Link>
        </div>
      </section>

      <footer className="guide-footer">
        <strong>HANDSPEAK</strong>
        <p>Human-Computer Interaction Project</p>
        <p>Developed by Ritu and Priyanshi</p>
      </footer>
    </main>
  );
}
