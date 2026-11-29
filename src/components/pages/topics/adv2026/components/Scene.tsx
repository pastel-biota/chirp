import { Canvas, useFrame } from "@react-three/fiber";
import type { FC } from "react";
import { Suspense, useContext, useEffect, useRef } from "react";
import { InfrastructureDiagram } from "./InfrastructureDiagram";
import { DiagramCamera } from "./DiagramCamera";
import { Vector3, type OrthographicCamera } from "three";
import { lerpNicely } from "./BlockDiagram";
import { CameraControls } from "@react-three/drei";
import { CanvasReadyTimingContext } from "./context";

export const Scene: FC = () => {
  return (
    <Canvas
      orthographic
      flat
      dpr={typeof window === "undefined" ? 1 : window.devicePixelRatio}
      camera={{
        position: [35, 30, 35],
        near: 0.1,
        far: 1000,
        manual: true,
      }}
    >
      <SceneContent />
    </Canvas>
  );
};

const SceneContent: FC = () => {
  const canvasReadyTimingRef = useRef<number>(null);
  const cameraRef = useRef<CameraControls>(null);

  useFrame(({ clock, camera }) => {
    if(canvasReadyTimingRef.current === null) {
      canvasReadyTimingRef.current = clock.elapsedTime;
    }

    const t = clock.elapsedTime - canvasReadyTimingRef.current;

    if(t < 4) {
      camera.position.x = 10 + lerpNicely(t / 4) * 25;
      camera.lookAt(new Vector3());
    }
  });


  return (
    <CanvasReadyTimingContext.Provider value={canvasReadyTimingRef}>
      <CameraControls ref={cameraRef} />
      <color attach="background" args={["#ffffff"]} />
      <DiagramCamera />
      <InfrastructureDiagram />
      <ambientLight args={[0xffffff, 1.5]} />
      <directionalLight
        args={[0xffffff, 3.5]}
        position={[50, 100, 0]}
      />
    </CanvasReadyTimingContext.Provider>
  );
};

