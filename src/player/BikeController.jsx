import { useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import * as THREE from "three";
import { playerState } from "./PlayerState";

export default function BikeController({
  children,
  spawnPosition = [0, 0, 0],
  initialRotation = 0,
}) {
  const bikeRef = useRef(null);

  const velocity = useRef(0);

  const keys = useRef({
    w: false,
    a: false,
    s: false,
    d: false,
    shift: false,
  });

  useEffect(() => {
    const down = (e) => {
      const key =
        e.key === "Shift"
          ? "shift"
          : e.key.toLowerCase();

      if (keys.current[key] !== undefined) {
        keys.current[key] = true;
      }
    };

    const up = (e) => {
      const key =
        e.key === "Shift"
          ? "shift"
          : e.key.toLowerCase();

      if (keys.current[key] !== undefined) {
        keys.current[key] = false;
      }
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useEffect(() => {
    if (bikeRef.current) {
      playerState.bikeRef = bikeRef.current;
    }
  }, []);

  useFrame(() => {
    if (!bikeRef.current) return;

    const acceleration = keys.current.shift
      ? 0.03
      : 0.01;

    const braking = 0.02;
    const friction = 0.98;

    const maxForwardSpeed = keys.current.shift
      ? 3.0
      : 0.5;

    const maxReverseSpeed = -0.3;

    if (keys.current.w) {
      velocity.current += acceleration;
    }

    if (keys.current.s) {
      velocity.current -= braking;
    }

    velocity.current *= friction;

    velocity.current = Math.min(
      maxForwardSpeed,
      velocity.current
    );

    velocity.current = Math.max(
      maxReverseSpeed,
      velocity.current
    );

    const steeringStrength =
      Math.abs(velocity.current) * 0.06;

    if (keys.current.a) {
      bikeRef.current.rotation.y += steeringStrength;
    }

    if (keys.current.d) {
      bikeRef.current.rotation.y -= steeringStrength;
    }

    const forward = new THREE.Vector3(
      0,
      0,
      1
    );

    forward.applyQuaternion(
      bikeRef.current.quaternion
    );

    bikeRef.current.position.add(
      forward.multiplyScalar(
        velocity.current
      )
    );
  });

  return (
    <group
      ref={bikeRef}
      position={spawnPosition}
      rotation={[0, initialRotation, 0]}
    >
      {children}
    </group>
  );
}