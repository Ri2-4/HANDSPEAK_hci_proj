import YouTubeSearch from "../components/YouTubeSearch";

export default function YouTubeSearchTest() {
  const handleSelectVideo = (videoId) => {
    alert(`Selected YouTube video: ${videoId}`);
  };

  return (
    <main className="page">
      <YouTubeSearch onSelectVideo={handleSelectVideo} />
    </main>
  );
}
