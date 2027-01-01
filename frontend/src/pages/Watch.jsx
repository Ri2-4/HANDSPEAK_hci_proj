
import { useEffect, useRef, useState } from "react";
import playerController from "../utils/playerController";
import GesturePanel from "../components/GesturePanel";

let youtubeApiPromise;

function loadYouTubeAPI() {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve) => {
      const previousCallback = window.onYouTubeIframeAPIReady;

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
        script.src = "https://www.youtube.com/iframe_api";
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

  const playerElementRef = useRef(null);
  const playerInstanceRef = useRef(null);

  const handleLoadVideo = async (e) => {
    e.preventDefault();

    setError("");
    setPlayerReady(false);
    setVideoId("");
    playerController.setPlayer(null);

    if (playerInstanceRef.current) {
      playerInstanceRef.current.destroy();
      playerInstanceRef.current = null;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/youtube/validate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to load video.");
      }

      setVideoId(data.video_id);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!videoId || !playerElementRef.current) return;

    let active = true;
    let createdPlayer = null;

    loadYouTubeAPI()
      .then((YT) => {
        if (!active || !playerElementRef.current) return;

        createdPlayer = new YT.Player(playerElementRef.current, {
          videoId,
          playerVars: {
            playsinline: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (!active) {
                event.target.destroy();
                return;
              }

              playerInstanceRef.current = event.target;
              playerController.setPlayer(event.target);
              setPlayerReady(true);
            },

            onError: () => {
              if (active) {
                setError("YouTube could not play this video.");
              }
            },
          },
        });
      })
      .catch(() => {
        if (active) {
          setError("Could not load the YouTube Player API.");
        }
      });

    return () => {
      active = false;

      if (playerInstanceRef.current === createdPlayer) {
        playerController.setPlayer(null);
        playerInstanceRef.current = null;
      }

      if (createdPlayer) {
        createdPlayer.destroy();
      }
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
      <h1>Watch Video</h1>

      <p>
        Enter a YouTube link to start your gesture-controlled video.
      </p>

      <form onSubmit={handleLoadVideo} className="youtube-form">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste your YouTube URL here"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Load Video"}
        </button>
      </form>

      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}

      {videoId && (
        <>
          <div className="video-container">
            <div ref={playerElementRef} />
          </div>

          <p>
            {playerReady
              ? "Player ready!"
              : "Preparing player..."}
          </p>

          <div className="manual-controls">
            <button
              disabled={!playerReady}
              onClick={() => runCommand("TOGGLE_PLAY")}
            >
              Play / Pause
            </button>

            <button
              disabled={!playerReady}
              onClick={() => runCommand("TOGGLE_MUTE")}
            >
              Mute / Unmute
            </button>

            <button
              disabled={!playerReady}
              onClick={() => runCommand("VOLUME_DOWN")}
            >
              Volume -
            </button>

            <button
              disabled={!playerReady}
              onClick={() => runCommand("VOLUME_UP")}
            >
              Volume +
            </button>

            <button
              disabled={!playerReady}
              onClick={() => runCommand("REWIND")}
            >
              -10 sec
            </button>

            <button
              disabled={!playerReady}
              onClick={() => runCommand("FORWARD")}
            >
              +10 sec
            </button>
          </div>

          <GesturePanel onCommand={runCommand} />
        </>
      )}

      <p className="module-label">
        Video Playback Module — Priyanshi
      </p>
    </main>
  );
}
