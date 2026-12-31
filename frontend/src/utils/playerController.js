
let player = null;

const SEEK_SECONDS = 10;
const VOLUME_STEP = 10;

const playerController = {
  setPlayer(youtubePlayer) {
    player = youtubePlayer;
  },

  execute(command) {
    if (!player || typeof player.getPlayerState !== "function") {
      console.warn("YouTube player is not ready.");
      return;
    }

    switch (command) {
      case "TOGGLE_PLAY": {
        const state = player.getPlayerState();

        // 1 = playing, 3 = buffering
        if (state === 1 || state === 3) {
          player.pauseVideo();
        } else {
          player.playVideo();
        }
        break;
      }

      case "TOGGLE_MUTE":
        if (player.isMuted()) {
          player.unMute();
        } else {
          player.mute();
        }
        break;

      case "VOLUME_UP": {
        const currentVolume = player.getVolume();
        player.setVolume(Math.min(100, currentVolume + VOLUME_STEP));
        break;
      }

      case "VOLUME_DOWN": {
        const currentVolume = player.getVolume();
        player.setVolume(Math.max(0, currentVolume - VOLUME_STEP));
        break;
      }

      case "FORWARD": {
        const currentTime = player.getCurrentTime();
        const duration = player.getDuration();

        player.seekTo(
          Math.min(duration, currentTime + SEEK_SECONDS),
          true
        );
        break;
      }

      case "REWIND": {
        const currentTime = player.getCurrentTime();

        player.seekTo(
          Math.max(0, currentTime - SEEK_SECONDS),
          true
        );
        break;
      }

      default:
        console.warn("Unknown gesture command:", command);
    }
  },
};

export default playerController;

