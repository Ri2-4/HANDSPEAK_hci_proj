
import { processGesture } from "../../../static/js/commandProcessor.js";

export function getGestureCommand(gestureData) {
  let action = null;

  processGesture(gestureData, (commandData) => {
    action = commandData.action;
  });

  return action;
}
