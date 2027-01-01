import json
import os
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import urlopen

from flask import Blueprint, jsonify, request


youtube_search_bp = Blueprint("youtube_search", __name__)

YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search"


@youtube_search_bp.route("/api/youtube/search", methods=["GET"])
def search_youtube():
    # Read the API key from the server environment.
    api_key = os.environ.get("YOUTUBE_API_KEY")

    if not api_key:
        return jsonify({
            "error": "YouTube API key is not configured on the server."
        }), 503

    # Read and validate the search query.
    query = request.args.get("q", "").strip()

    if not query:
        return jsonify({
            "error": "Please enter something to search for."
        }), 400

    if len(query) > 200:
        return jsonify({
            "error": "Search query must be 200 characters or fewer."
        }), 400

    params = {
        "part": "snippet",
        "q": query,
        "type": "video",
        "videoEmbeddable": "true",
        "maxResults": 12,
        "order": "relevance",
        "key": api_key,
    }

    url = f"{YOUTUBE_SEARCH_URL}?{urlencode(params)}"

    try:
        with urlopen(url, timeout=15) as response:
            data = json.loads(response.read().decode("utf-8"))

        results = []

        for item in data.get("items", []):
            video_id = item.get("id", {}).get("videoId")
            snippet = item.get("snippet", {})

            if not video_id:
                continue

            thumbnails = snippet.get("thumbnails", {})
            thumbnail = (
                thumbnails.get("high")
                or thumbnails.get("medium")
                or thumbnails.get("default")
                or {}
            )

            results.append({
                "videoId": video_id,
                "title": snippet.get("title", ""),
                "channelTitle": snippet.get("channelTitle", ""),
                "description": snippet.get("description", ""),
                "thumbnail": thumbnail.get("url", ""),
                "publishedAt": snippet.get("publishedAt", ""),
            })

        return jsonify({"results": results}), 200

    except HTTPError as error:
        if error.code == 403:
            return jsonify({
                "error": (
                    "YouTube search is unavailable. "
                    "Please check the API key, permissions, or quota."
                )
            }), 403

        return jsonify({
            "error": "YouTube search request failed."
        }), 502

    except (URLError, TimeoutError):
        return jsonify({
            "error": "Could not connect to YouTube. Please try again."
        }), 502

    except (json.JSONDecodeError, UnicodeDecodeError):
        return jsonify({
            "error": "Received an invalid response from YouTube."
        }), 502
