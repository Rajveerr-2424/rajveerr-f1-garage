import { Canvas } from "@react-three/fiber";
import GarageWorld from "./world/GarageWorld";
import FollowCamera from "./player/FollowCamera";

export default function App() {
  return (
    <Canvas
      camera={{
        position: [0, 20, -50],
        fov: 60,
      }}
    >
      <color attach="background" args={["#050816"]} />

      <ambientLight intensity={2} />

      <directionalLight
        position={[50, 50, 50]}
        intensity={4}
      />

      <GarageWorld />

      <FollowCamera />
    </Canvas>
  );
}