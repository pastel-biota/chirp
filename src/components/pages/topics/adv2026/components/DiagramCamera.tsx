import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { OrthographicCamera } from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export const DiagramCamera = () => {
  const camera = useThree((state) => state.camera);
  const element = useThree((state) => state.gl.domElement);
  const size = useThree((state) => state.size);
  const controls = useRef<OrbitControls | null>(null);

  useEffect(() => {
    if (!(camera instanceof OrthographicCamera)) return;

    const aspect = size.width / size.height;
    const d = Math.max(12, 16 / aspect);
    const offset = 1.5 + Math.max(0, 1.5 - aspect) * 9;
    camera.left = -d * aspect;
    camera.right = d * aspect;
    camera.top = d + offset;
    camera.bottom = -d + offset;
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  useEffect(() => {
    const orbit = new OrbitControls(camera, element);
    orbit.enablePan = false;
    orbit.enableZoom = false;
    orbit.rotateSpeed = 0.3;
    controls.current = orbit;

    return () => {
      controls.current = null;
      orbit.dispose();
    };
  }, [camera, element]);

  useFrame(() => controls.current?.update());

  return null;
};
