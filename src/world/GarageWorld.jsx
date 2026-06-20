import { Suspense } from "react";
import { useGLTF } from "@react-three/drei";
import BikeController from "../player/BikeController";
import CameraZone from "../zones/CameraZone";


function GarageModel() {
  const { scene } = useGLTF(
    "/models/red_bull_f1_garage.glb"
  );

  return (
    <primitive
      object={scene}
      scale={1}
      position={[0, 7, 0]}
    />
  );
}

function McLarenModel() {
  const { scene } = useGLTF(
    "/models/f1_2021_mclaren_mcl35m.glb"
  );

  return (
    <primitive
      object={scene}
      scale={10}
      position={[8, 8, -40]}
      rotation={[0, -Math.PI / 2, 0]}
    />
  );
}

function TronBikeModel() {
  const { scene } = useGLTF(
    "/models/tron_moto_sdc__free.glb"
  );

  return (
    <group rotation={[0, 0, 0]}>
      <primitive
        object={scene}
        scale={0.02}
        position={[0, 3.9, 0]}
      />
    </group>
  );
}

function TyresModel() {
  const { scene } = useGLTF(
    "/models/f1_tyres_pack_2022_-_hard_-_medium_-_soft.glb"
  );

  return (
    <primitive
      object={scene}
      scale={8}
      position={[-30, 3, -9]}
    />
  );
}

export default function GarageWorld() {
  return (
    <>
      <gridHelper args={[500, 500]} />

      <axesHelper args={[10]} />

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[500, 500]} />
        <meshStandardMaterial color="#777777" />
      </mesh>

      <Suspense fallback={null}>
        <CameraZone />
        <F1InteractionZone />
        <GarageModel />
        <McLarenModel />

        <BikeController
            spawnPosition={[0, 0, 30]}
            initialRotation={Math.PI}
        >
        <TronBikeModel />
         </BikeController>

         <TyresModel />
        </Suspense>
    </>
  );
}