import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { playerState } from "./PlayerState";
import { cameraState } from "./CameraState";

export default function FollowCamera() {
  const { camera } = useThree();

  const desiredPosition =
    new THREE.Vector3();

  const lookTarget =
    new THREE.Vector3();

  useFrame(() => {
    const bike = playerState.bikeRef;

    if (!bike) return;

    let height = 18;
    let distance = 40;

    if (
      cameraState.mode ===
      "INSIDE_GARAGE"
    ) {
      height = 10;
      distance = 18;
    }

    desiredPosition.set(
      0,
      height,
      -distance
    );

    desiredPosition.applyQuaternion(
      bike.quaternion
    );

    desiredPosition.add(
      bike.position
    );

    camera.position.lerp(
      desiredPosition,
      0.05
    );

    lookTarget.copy(
      bike.position
    );

    lookTarget.y += 4;

    camera.lookAt(
      lookTarget
    );
  });

  return null;
}