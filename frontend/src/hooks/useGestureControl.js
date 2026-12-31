
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { createGestureEngine } from "../utils/gestureEngine";

const INITIAL_DETECTION = {
  gesture: "None",
  confidence: 0,
  valid: false,
  locked: false,
};

export function useGestureControl({ onGesture } = {}) {
  const videoRef = useRef(null);
  const engineRef = useRef(null);
  const onGestureRef = useRef(onGesture);

  const [isCameraActive, setIsCameraActive] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(false);

  const [status, setStatus] =
    useState("Camera is off");

  const [error, setError] =
    useState("");

  const [detection, setDetection] =
    useState(INITIAL_DETECTION);

  const [lastGesture, setLastGesture] =
    useState(null);

  useEffect(() => {
    onGestureRef.current = onGesture;
  }, [onGesture]);

  const stopCamera = useCallback(() => {
    const engine = engineRef.current;

    engineRef.current = null;

    engine?.stop();

    setIsCameraActive(false);
    setIsLoading(false);
    setDetection(INITIAL_DETECTION);
    setLastGesture(null);
    setStatus("Camera is off");
  }, []);

  const startCamera = useCallback(async () => {
    if (engineRef.current) return;

    if (!videoRef.current) {
      setError("Webcam preview is unavailable.");
      return;
    }

    setError("");
    setIsLoading(true);
    setDetection(INITIAL_DETECTION);
    setLastGesture(null);
    setStatus("Initializing gesture control...");

    const engine = createGestureEngine({
      video: videoRef.current,

      onStatus: (message) => {
        if (engineRef.current !== engine) return;

        setStatus(message);
      },

      onDetection: (data) => {
        if (engineRef.current !== engine) return;

        setDetection(data);
      },

      onGesture: (gestureData) => {
        if (engineRef.current !== engine) return;

        setLastGesture(gestureData);

        onGestureRef.current?.(gestureData);
      },

      onError: (cameraError) => {
        if (engineRef.current !== engine) return;

        engineRef.current = null;

        setError(
          cameraError?.message ||
          "Unable to initialize gesture control."
        );

        setIsCameraActive(false);
        setIsLoading(false);
        setDetection(INITIAL_DETECTION);
        setStatus("Camera error");
      },
    });

    engineRef.current = engine;

    try {
      await engine.start();

      if (engineRef.current !== engine) return;

      setIsCameraActive(engine.isRunning());
    } catch (startError) {
      if (engineRef.current !== engine) return;

      engineRef.current = null;

      engine.stop();

      setError(
        startError?.message ||
        "Unable to start the camera."
      );

      setIsCameraActive(false);
      setIsLoading(false);
      setDetection(INITIAL_DETECTION);
      setStatus("Camera error");
    } finally {
      if (engineRef.current === engine) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      const engine = engineRef.current;

      engineRef.current = null;

      engine?.stop();
    };
  }, []);

  return {
    videoRef,
    isCameraActive,
    isLoading,
    status,
    error,
    detection,
    lastGesture,
    startCamera,
    stopCamera,
  };
}
