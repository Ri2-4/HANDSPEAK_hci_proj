
import { useState } from "react";
import WebcamPreview from "./WebcamPreview";
import { useGestureControl } from "../hooks/useGestureControl";
import { getGestureCommand } from "../utils/gestureCommands";
import "../styles/gesture.css";

const GESTURE_LABELS = {
  None: "No gesture",
  Open_Palm: "Open Palm",
  Closed_Fist: "Closed Fist",
  Thumb_Up: "Thumb Up",
  Thumb_Down: "Thumb Down",
  Pointing_Up: "Pointing Up",
  ILoveYou: "I Love You",
};

const COMMAND_DETAILS = {
  TOGGLE_PLAY: {
    label: "Play / Pause",
    icon: "⏯",
  },
  TOGGLE_MUTE: {
    label: "Mute / Unmute",
    icon: "🔇",
  },
  VOLUME_UP: {
    label: "Volume Up",
    icon: "🔊",
  },
  VOLUME_DOWN: {
    label: "Volume Down",
    icon: "🔉",
  },
  FORWARD: {
    label: "Forward 10 seconds",
    icon: "⏩",
  },
  REWIND: {
    label: "Rewind 10 seconds",
    icon: "⏪",
  },
};

export default function GesturePanel({ onCommand }) {
  const [lastCommand, setLastCommand] = useState(null);
  const [commandCount, setCommandCount] = useState(0);

  function handleGesture(gestureData) {
    const command = getGestureCommand(gestureData);

    if (!command) return;

    setLastCommand(command);
    setCommandCount((previous) => previous + 1);

    console.log("Gesture command:", command);

    onCommand?.(command);
  }

  const {
    videoRef,
    isCameraActive,
    isLoading,
    status,
    error,
    detection,
    startCamera,
    stopCamera,
  } = useGestureControl({
    onGesture: handleGesture,
  });

const confidence =
  detection.gesture === "None"
    ? 0
    : Math.min(
        100,
        Math.max(0, detection.confidence * 100)
      );

  const gestureLabel =
    GESTURE_LABELS[detection.gesture] ||
    detection.gesture;

  const actionDetails = lastCommand
    ? COMMAND_DETAILS[lastCommand]
    : null;

  function handleStart() {
    setLastCommand(null);
    setCommandCount(0);
    startCamera();
  }

  function handleStop() {
    stopCamera();
  }

  return (
    <section
      className="gesture-panel"
      aria-label="Gesture control panel"
    >
      <header className="gesture-panel-header">
        <div className="gesture-heading">
          <span
            className="gesture-heading-icon"
            aria-hidden="true"
          >
            ✋
          </span>

          <div>
            <h2>Gesture Control</h2>
            <p>Control playback with your hands</p>
          </div>
        </div>

        <div
          className={`gesture-camera-badge ${
            isCameraActive
              ? "camera-active"
              : isLoading
                ? "camera-loading"
                : "camera-inactive"
          }`}
        >
          <span className="camera-status-dot" />

          {isCameraActive
            ? "Active"
            : isLoading
              ? "Starting"
              : "Offline"}
        </div>
      </header>

      <WebcamPreview
        videoRef={videoRef}
        isCameraActive={isCameraActive}
        isLoading={isLoading}
      />

      <div className="gesture-metrics">
        <div className="gesture-metric-card">
          <span className="gesture-metric-label">
            Detected Gesture
          </span>

          <strong className="gesture-metric-value">
            {gestureLabel}
          </strong>
        </div>

        <div className="gesture-metric-card">
          <span className="gesture-metric-label">
            Confidence
          </span>

          <strong className="gesture-metric-value">
            {confidence.toFixed(1)}%
          </strong>

          <div
            className="gesture-confidence-track"
            role="progressbar"
            aria-label="Gesture recognition confidence"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(confidence)}
          >
            <div
              className={`gesture-confidence-fill ${
                detection.valid
                  ? "confidence-valid"
                  : ""
              }`}
              style={{
                width: `${confidence}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="gesture-action-card">
        <span className="gesture-metric-label">
          Last Command
        </span>

        <div className="gesture-action-content">
          <span
            className="gesture-action-icon"
            aria-hidden="true"
          >
            {actionDetails?.icon || "—"}
          </span>

          <strong>
            {actionDetails?.label || "No command yet"}
          </strong>
        </div>

        <span className="gesture-command-count">
          Commands triggered: {commandCount}
        </span>
      </div>

      <div
        className="gesture-status-message"
        role="status"
      >
        <span
          className="gesture-status-icon"
          aria-hidden="true"
        >
          ⓘ
        </span>

        <span>{status}</span>
      </div>

      {error && (
        <div
          className="gesture-error-message"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="gesture-controls">
        <button
          type="button"
          className="gesture-button gesture-start-button"
          onClick={handleStart}
          disabled={isCameraActive || isLoading}
        >
          <span aria-hidden="true">▶</span>

          {isLoading ? "Starting..." : "Start Camera"}
        </button>

        <button
          type="button"
          className="gesture-button gesture-stop-button"
          onClick={handleStop}
          disabled={!isCameraActive && !isLoading}
        >
          <span aria-hidden="true">■</span>

          Stop Camera
        </button>
      </div>

      <p className="gesture-privacy-note">
        🔒 Gesture recognition runs locally in your
        browser. Webcam footage is not uploaded.
      </p>
    </section>
  );
}
