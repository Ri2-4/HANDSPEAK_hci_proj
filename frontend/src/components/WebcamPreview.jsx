
export default function WebcamPreview({
  videoRef,
  isCameraActive,
  isLoading,
}) {
  return (
    <div className="webcam-preview">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`webcam-video ${
          isCameraActive ? "webcam-video-active" : ""
        }`}
        aria-label="Live webcam preview for gesture control"
      />

      {isCameraActive ? (
        <>
          <div className="webcam-live-label">
            <span className="webcam-live-dot" />
            LIVE PREVIEW
          </div>

          <div
            className="webcam-corners"
            aria-hidden="true"
          >
            <span className="webcam-corner top-left" />
            <span className="webcam-corner top-right" />
            <span className="webcam-corner bottom-left" />
            <span className="webcam-corner bottom-right" />
          </div>
        </>
      ) : (
        <div className="webcam-placeholder">
          {isLoading ? (
            <>
              <div
                className="webcam-spinner"
                aria-hidden="true"
              />

              <h3>Starting camera</h3>

              <p>Initializing gesture recognition...</p>
            </>
          ) : (
            <>
              <div className="webcam-placeholder-icon">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="5"
                    width="15"
                    height="14"
                    rx="3"
                  />
                  <path d="m17 10 5-3v10l-5-3" />
                </svg>
              </div>

              <h3>Camera is off</h3>

              <p>
                Start your camera to enable gesture control.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
