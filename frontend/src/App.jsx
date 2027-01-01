
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Guide from "./pages/Guide";
import GestureTest from "./pages/GestureTest";
import YouTubeSearchTest from "./pages/YouTubeSearchTest";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watch" element={<Watch />} />
        <Route path="/guide" element={<Guide />} />

        {import.meta.env.DEV && (
          <>
            <Route
              path="/test-gesture"
              element={<GestureTest />}
            />

            <Route
              path="/test-youtube-search"
              element={<YouTubeSearchTest />}
            />
          </>
        )}
      </Routes>
    </>
  );
}
