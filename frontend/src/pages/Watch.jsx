
import { useEffect, useRef, useState } from "react";
import playerController from "../utils/playerController";
import GesturePanel from "../components/GesturePanel";
import YouTubeSearch from "../components/YouTubeSearch";
import "../styles/watch.css";

let youtubeApiPromise;

const MANUAL_CONTROLS = [
  {
    command: "TOGGLE_PLAY",
    label: "Play / Pause",
    icon: "⏯",
  },
  {
    command: "TOGGLE_MUTE",
    label: "Mute / Unmute",
    icon: "🔇",
  },
  {
    command: "VOLUME_UP",
    label: "Volume +",
    icon: "🔊",
  },
  {
    command: "VOLUME_DOWN",
    label: "Volume −",
    icon: "🔉",
  },
  {
    command: "REWIND",
    label: "−10 sec",
    icon: "⏪",
  },
  {
    command: "FORWARD",
    label: "+10 sec",
    icon: "⏩",
  },
];

const GESTURE_REFERENCE = [
  {
    icon: "✋",
    gesture: "Open Palm",
    action: "Play / Pause",
  },
  {
    icon: "✊",
    gesture: "Closed Fist",
    action: "Mute / Unmute",
  },
  {
    icon: "👍",
    gesture: "Thumb Up",
    action: "Volume Up",
  },
  {
    icon: "👎",
    gesture: "Thumb Down",
    action: "Volume Down",
  },
  {
    icon: "☝️",
    gesture: "Pointing Up",
    action: "Forward 10 sec",
  },
  {
    icon: "🤟",
    gesture: "I Love You",
    action: "Rewind 10 sec",
  },
];

function loadYouTubeAPI() {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve) => {
      const previousCallback =
        window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = () => {
        previousCallback?.();
        resolve(window.YT);
      };

      if (
        !document.querySelector(
          'script[src="https://www.youtube.com/iframe_api"]'
        )
      ) {
        const script = document.createElement("script");
        script.src =
          "https://www.youtube.com/iframe_api";

        document.head.appendChild(script);
      }
    });
  }

  return youtubeApiPromise;
}

export default function Watch() {
  const [url, setUrl] = useState("");
  const [videoId, setVideoId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const [playerFailed, setPlayerFailed] = useState(false);

  const playerElementRef = useRef(null);
  const handleSelectSearchVideo = (selectedVideoId) => {
  if (!selectedVideoId) return;

  setError("");
  setUrl("");
  setPlayerReady(false);
  setPlayerFailed(false);
  playerController.setPlayer(null);

  setVideoId(selectedVideoId);
  };
  const handleLoadVideo = async (e) => {
    e.preventDefault();

    setError("");
    setPlayerReady(false);
    setPlayerFailed(false);
    setVideoId("");
    playerController.setPlayer(null);
    setLoading(true);

    try {
      const response = await fetch(
        "/api/youtube/validate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ url }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Unable to load video."
        );
      }

      setVideoId(data.video_id);
    } catch (err) {
      setError(
        err.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!videoId || !playerElementRef.current) {
      return;
    }

    let active = true;
    let createdPlayer = null;

    const container = playerElementRef.current;

    loadYouTubeAPI()
      .then((YT) => {
        if (!active) return;

        const playerMount =
          document.createElement("div");

        container.replaceChildren(playerMount);

        createdPlayer = new YT.Player(playerMount, {
          width: "100%",
          height: "100%",
          videoId,

          playerVars: {
            playsinline: 1,
            origin: window.location.origin,
          },

          events: {
            onReady: (event) => {
              if (!active) return;

              playerController.setPlayer(event.target);
              setPlayerReady(true);
            },

            onError: () => {
              if (!active) return;

              playerController.setPlayer(null);
              setPlayerReady(false);
              setPlayerFailed(true);

              setError(
                "YouTube could not play this video."
              );
            },
          },
        });
      })
      .catch(() => {
        if (!active) return;

        setPlayerReady(false);
        setPlayerFailed(true);

        setError(
          "Could not load the YouTube Player API."
        );
      });

    return () => {
      active = false;

      playerController.setPlayer(null);

      if (createdPlayer) {
        createdPlayer.destroy();
      }

      container.replaceChildren();
    };
  }, [videoId]);

  const runCommand = (command) => {
    if (!playerReady) {
      console.warn(
        "Player is not ready. Command ignored:",
        command
      );

      return;
    }

    playerController.execute(command);
  };

  return (
    <main className="page watch-page">

      {/* Page heading */}

      <header className="watch-header">
        <span className="watch-eyebrow">
          Hands-free experience
        </span>

        <h1>Watch hands-free.</h1>

        <p>
          Your hands. Your controls. Your experience.
          Control YouTube playback using natural hand
          gestures.
        </p>
      </header>
      {/* YouTube Search */}

        <YouTubeSearch
         onSelectVideo={handleSelectSearchVideo}
       />
      {/* Video source */}

      <section className="watch-source-card">
        <label
          htmlFor="youtube-url"
          className="watch-input-label"
        >
          YouTube video link
        </label>

        <form
          onSubmit={handleLoadVideo}
          className="youtube-form"
        >
          <input
            id="youtube-url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste your YouTube URL here"
            disabled={loading}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Load Video"}
          </button>
        </form>
      </section>

      {/* Error feedback */}

      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}

      {/* Video and gesture workspace */}

      {videoId ? (
        <div className="watch-workspace">

          {/* Video player card */}

          <section
            className="watch-player-card"
            aria-label="YouTube video player"
          >
            <header className="watch-card-header">
              <h2>Now Playing</h2>

              <span
                role="status"
                className={`watch-player-status ${
                  playerReady ? "is-ready" : ""
                }`}
              >
                <span
                  className="watch-status-dot"
                  aria-hidden="true"
                />

                {playerFailed
                  ? "Unavailable"
                  : playerReady
                    ? "Player ready"
                    : "Preparing player"}
              </span>
            </header>

            <div
              className="video-container"
              ref={playerElementRef}
            />

            <h3 className="watch-controls-heading">
              Manual Controls
            </h3>

            <div className="manual-controls">
              {MANUAL_CONTROLS.map((control) => (
                <button
                  key={control.command}
                  type="button"
                  disabled={!playerReady}
                  onClick={() =>
                    runCommand(control.command)
                  }
                >
                  <span
                    className="watch-control-icon"
                    aria-hidden="true"
                  >
                    {control.icon}
                  </span>

                  <span>{control.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Gesture control card */}

          <GesturePanel onCommand={runCommand} />

        </div>
      ) : (
        <section
          className="watch-empty-state"
          aria-label="Video loading area"
        >
          <div
            className="watch-empty-icon"
            aria-hidden="true"
          >
            ▶
          </div>

          <h2>
            {loading
              ? "Loading your video..."
              : "Ready when you are"}
          </h2>

          <p>
            {loading
              ? "Please wait while we prepare your video."
              : "Paste a YouTube link above to begin your hands-free viewing experience."}
          </p>
        </section>
      )}

      {/* Quick gesture reference */}

      <section className="watch-gesture-reference">
        <h2>Quick Gesture Reference</h2>

        <div className="watch-reference-grid">
          {GESTURE_REFERENCE.map((item) => (
            <div
              className="watch-reference-item"
              key={item.gesture}
            >
              <span
                className="watch-reference-icon"
                aria-hidden="true"
              >
                {item.icon}
              </span>

              <strong>{item.gesture}</strong>

              <small>{item.action}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Page footer */}

      <footer className="watch-footer">
        HANDSPEAK — Gesture-powered video playback
      </footer>

    </main>
  );
}
