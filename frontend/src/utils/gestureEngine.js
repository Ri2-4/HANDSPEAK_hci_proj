
import {
  GestureRecognizer,
  FilesetResolver,
} from "@mediapipe/tasks-vision";

const CONFIDENCE_THRESHOLD = 0.60;
const REQUIRED_FRAMES = 5;
const RELEASE_FRAMES = 4;
const DETECTION_INTERVAL = 80;

const SUPPORTED_GESTURES = new Set([
  "Open_Palm",
  "Closed_Fist",
  "Thumb_Up",
  "Thumb_Down",
  "Pointing_Up",
  "ILoveYou",
]);

export function createGestureEngine({
  video,
  onGesture,
  onStatus,
  onDetection,
  onError,
}) {
  let recognizer = null;
  let stream = null;
  let animationFrameId = null;

  let running = false;
  let starting = false;
  let sessionId = 0;

  let lastVideoTime = -1;
  let lastDetectionTime = 0;

  let currentGesture = null;
  let frameCount = 0;
  let releaseCount = 0;
  let gestureLocked = false;

  function resetGestureState() {
    currentGesture = null;
    frameCount = 0;
    releaseCount = 0;
    gestureLocked = false;
  }

  function updateStatus(message) {
    onStatus?.(message);
  }

  function detectGestures() {
    if (!running) return;

    const now = performance.now();

    if (
      recognizer &&
      video.readyState >= 2 &&
      video.currentTime !== lastVideoTime &&
      now - lastDetectionTime >= DETECTION_INTERVAL
    ) {
      lastVideoTime = video.currentTime;
      lastDetectionTime = now;

      try {
        const results = recognizer.recognizeForVideo(
          video,
          now
        );

        const prediction = results.gestures?.[0]?.[0];

        const detected = prediction?.categoryName ?? "None";
        const confidence = prediction?.score ?? 0;

        const validGesture =
          SUPPORTED_GESTURES.has(detected) &&
          confidence >= CONFIDENCE_THRESHOLD;

        onDetection?.({
          gesture: detected,
          confidence,
          valid: validGesture,
          locked: gestureLocked,
        });

        if (!validGesture) {
          currentGesture = null;
          frameCount = 0;

          if (gestureLocked) {
            releaseCount++;

            if (releaseCount >= RELEASE_FRAMES) {
              resetGestureState();
              updateStatus("Ready for next gesture");
            } else {
              updateStatus("Release your gesture");
            }
          } else {
            releaseCount = 0;
            updateStatus("Show a supported hand gesture");
          }
        } else {
          releaseCount = 0;

          if (gestureLocked) {
            updateStatus(
              "Gesture triggered. Release to rearm."
            );
          } else {
            if (detected === currentGesture) {
              frameCount++;
            } else {
              currentGesture = detected;
              frameCount = 1;
            }

            updateStatus(
              `Recognizing ${detected} (${frameCount}/${REQUIRED_FRAMES})`
            );

            if (frameCount >= REQUIRED_FRAMES) {
              gestureLocked = true;

              const gestureData = {
                gesture: detected,
                confidence,
              };

              updateStatus(`Confirmed: ${detected}`);

              console.log(
                "Confirmed gesture:",
                gestureData
              );

              onGesture?.(gestureData);
            }
          }
        }
      } catch (error) {
        stop();
        onError?.(error);
        return;
      }
    }

    if (running) {
      animationFrameId =
        requestAnimationFrame(detectGestures);
    }
  }

  async function start() {
    if (running || starting) return;

    starting = true;
    const currentSession = ++sessionId;

    try {
      if (!video) {
        throw new Error("Webcam video element is missing.");
      }

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error(
          "Camera access requires a supported browser and a secure connection."
        );
      }

      updateStatus("Loading MediaPipe...");

      const vision = await FilesetResolver.forVisionTasks(
        "/wasm"
      );

      if (currentSession !== sessionId) return;

      const newRecognizer =
        await GestureRecognizer.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "/models/gesture_recognizer.task",
          },
          runningMode: "VIDEO",
          numHands: 1,
        });

      if (currentSession !== sessionId) {
        newRecognizer.close();
        return;
      }

      recognizer = newRecognizer;

      updateStatus("Requesting camera access...");

      const newStream =
        await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 640 },
            height: { ideal: 480 },
            frameRate: { ideal: 15, max: 15 },
          },
          audio: false,
        });

      if (currentSession !== sessionId) {
        newStream.getTracks().forEach(
          (track) => track.stop()
        );
        return;
      }

      stream = newStream;

      video.srcObject = stream;
      video.muted = true;
      video.playsInline = true;

      await video.play();

      if (currentSession !== sessionId) return;

      resetGestureState();

      lastVideoTime = -1;
      lastDetectionTime = 0;

      running = true;

      updateStatus("Camera started! Show your hand.");

      animationFrameId =
        requestAnimationFrame(detectGestures);
    } catch (error) {
      if (currentSession === sessionId) {
        stop();
        onError?.(error);
      }
    } finally {
      if (currentSession === sessionId) {
        starting = false;
      }
    }
  }

  function stop() {
    sessionId++;

    running = false;
    starting = false;

    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }

    if (stream) {
      stream.getTracks().forEach(
        (track) => track.stop()
      );

      stream = null;
    }

    if (video) {
      video.pause();
      video.srcObject = null;
    }

    if (recognizer) {
      recognizer.close();
      recognizer = null;
    }

    resetGestureState();

    lastVideoTime = -1;
    lastDetectionTime = 0;

    updateStatus("Camera stopped");
  }

  return {
    start,
    stop,
    isRunning: () => running,
  };
}
