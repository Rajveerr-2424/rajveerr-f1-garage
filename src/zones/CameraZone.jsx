import { useFrame } from "@react-three/fiber";
import { playerState } from "../player/PlayerState";
import { cameraState } from "../player/CameraState";

export default function CameraZone() {
  useFrame(() => {
    const bike = playerState.bikeRef;

    if (!bike) return;

    const { x, z } = bike.position;

    // Adjust these numbers later
    const insideGarage =
      x > -25 &&
      x < 25 &&
      z > -20 &&
      z < 20;

    cameraState.mode = insideGarage
      ? "INSIDE_GARAGE"
      : "OUTSIDE";
  });

  return null;
}