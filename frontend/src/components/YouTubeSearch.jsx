import { useState } from "react";
import "../styles/youtubeSearch.css";

function YouTubeSearch({ onSelectVideo }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (event) => {
    event.preventDefault();

    const searchQuery = query.trim();

    if (!searchQuery) {
      setError("Please enter a video name to search.");
      setResults([]);
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await fetch(
        `/api/youtube/search?q=${encodeURIComponent(searchQuery)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to search YouTube.");
      }

      setResults(data.results || []);

      if (!data.results?.length) {
        setError("No videos found. Try another search.");
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (video) => {
    if (typeof onSelectVideo === "function") {
      onSelectVideo(video.videoId);
    }
  };

  return (
    <section className="youtube-search">
      <h2>Search YouTube</h2>
      <p>Find a video and load it into your hands-free player.</p>

      <form onSubmit={handleSearch} className="youtube-search-form">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for a song, tutorial, or video..."
          aria-label="Search YouTube videos"
          maxLength={200}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && (
        <p className="youtube-search-message" role="status">
          {error}
        </p>
      )}

      {results.length > 0 && (
        <div className="youtube-search-results">
          {results.map((video) => (
            <article
              className="youtube-search-result"
              key={video.videoId}
            >
              <img
                src={video.thumbnail}
                alt=""
                loading="lazy"
              />

              <div className="youtube-search-result-info">
                <h3>{video.title}</h3>
                <p>{video.channelTitle}</p>

                <button
                  type="button"
                  onClick={() => handleSelect(video)}
                >
                  Select Video
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default YouTubeSearch;
