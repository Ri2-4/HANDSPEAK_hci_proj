
import { useState } from "react";
import GesturePanel from "../components/GesturePanel";

export default function GestureTest() {
  const [lastCommand, setLastCommand] = useState(null);

  function handleCommand(command) {
    console.log("Received video command:", command);
    setLastCommand(command);
  }

  return (
    <main
      className="page"
      style={{
        maxWidth: "620px",
        margin: "0 auto",
        padding: "32px 20px",
      }}
    >
      <h1>Gesture Control Preview</h1>

      <p
        style={{
          color: "#a1a1b5",
          margin: "8px 0 24px",
        }}
      >
        HANDSPEAK — Independent module preview
      </p>

      <GesturePanel onCommand={handleCommand} />

      <div
        style={{
          marginTop: "20px",
          padding: "16px",
          background: "#191925",
          border: "1px solid #303044",
          borderRadius: "12px",
        }}
      >
        <p
          style={{
            color: "#a1a1b5",
            fontSize: "12px",
            margin: "0 0 8px",
          }}
        >
          INTEGRATION CALLBACK TEST
        </p>

        <strong style={{ color: "#a78bfa" }}>
          {lastCommand || "Waiting for gesture..."}
        </strong>
      </div>
    </main>
  );
}
