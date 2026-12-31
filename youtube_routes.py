
from flask import Blueprint, request, jsonify
from urllib.parse import urlparse, parse_qs
import re

youtube_bp = Blueprint("youtube", __name__)

VIDEO_ID_PATTERN = re.compile(r"^[A-Za-z0-9_-]{11}$")

YOUTUBE_HOSTS = {
    "youtube.com",
    "www.youtube.com",
    "m.youtube.com",
    "music.youtube.com",
    "youtu.be",
}


def extract_video_id(url):
    """Extract an 11-character YouTube video ID from supported URL formats."""
    try:
        parsed = urlparse(url.strip())

        if parsed.scheme not in ("http", "https"):
            return None

        host = (parsed.hostname or "").lower()

        if host not in YOUTUBE_HOSTS:
            return None

        video_id = None

        if host == "youtu.be":
            video_id = parsed.path.strip("/").split("/")[0]

        elif parsed.path == "/watch":
            video_id = parse_qs(parsed.query).get("v", [None])[0]

        else:
            parts = parsed.path.strip("/").split("/")

            if len(parts) >= 2 and parts[0] in ("shorts", "embed", "live"):
                video_id = parts[1]

        if video_id and VIDEO_ID_PATTERN.fullmatch(video_id):
            return video_id

        return None

    except (ValueError, AttributeError):
        return None


@youtube_bp.route("/api/youtube/validate", methods=["POST"])
def validate_youtube_url():
    data = request.get_json(silent=True) or {}
    url = data.get("url", "")

    if not isinstance(url, str) or not url.strip():
        return jsonify({
            "success": False,
            "error": "Please enter a YouTube URL."
        }), 400

    video_id = extract_video_id(url)

    if not video_id:
        return jsonify({
            "success": False,
            "error": "Invalid YouTube URL. Please check the link."
        }), 400

    return jsonify({
        "success": True,
        "video_id": video_id,
        "embed_url": f"https://www.youtube.com/embed/{video_id}"
    }), 200

