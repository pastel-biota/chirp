import { Children, createContext, useContext, useEffect, useMemo, useRef, type PropsWithChildren } from "react";
import { BoxGeometry, Clock, Color, CubicBezierCurve, DoubleSide, Group, Mesh, MeshLambertMaterial, PlaneGeometry, Vector2, type Vector3Tuple } from "three";
import type { Diagram } from "./diagram";
import { useFrame } from "@react-three/fiber";
import { Edges, Text, type EdgesRef } from "@react-three/drei";
import { CanvasReadyTimingContext } from "./context";
import { diagramLabel, textCharsets } from "../assets/text";

const OPACITY_ANIM_S = 0.3;

const Depth = createContext(0);
const Index = createContext(0);

export const BlockDiagram = ({ children, dummy, ...diagram }: PropsWithChildren<Diagram & { dummy?: boolean }>) => {
  const depth = useContext(Depth);
  const time = useAnimationTime();

  const ref = useRef<Group>(null);

  useFrame((state) => {
    const group = ref.current;
    if(group == null) {
      return;
    }

    const t = time(state.clock);
    group.visible = t > 0;

    const travelingHeight = 3 / (depth + 1);
    const delta = travelingHeight - lerpNicely(t / 2) * travelingHeight;
    group.position.y = diagram.place[1] + delta;
  });

  return (
    <group ref={ref} name={diagram.id} position={diagram.place}>
      {(diagram.opacity == null || diagram.opacity > 0) && <DiagramShape diagram={diagram} />}
      {diagramLabel(diagram.id) !== "" && <DiagramLabel diagram={diagram} />}
      <group position={[0, diagram.size[1], 0]}>
        <Depth.Provider value={depth + (dummy ? 0 : 1)}>
          {Children.map(children, (child, index) => (
            <Index.Provider value={index}>
              {child}
            </Index.Provider>
          ))}
        </Depth.Provider>
      </group>
    </group>
  );
}

const DiagramShape = ({ diagram }: { diagram: Diagram }) => {
  const time = useAnimationTime();
  const planeMaterialRef = useRef<MeshLambertMaterial>(null);
  const edgesRef = useRef<EdgesRef>(null);

  const [width, height, depth] = diagram.size;
  const geometry = useMemo(() => height === 0
    ? new PlaneGeometry(width, depth).rotateX(-Math.PI / 2)
    : new BoxGeometry(width, height, depth).translate(0, height / 2, 0),
    [width, height, depth],
  );

  useFrame((state) => {
    const planeMaterial = planeMaterialRef.current;
    if(planeMaterial == null) {
      console.warn(`${diagram.id} | Material ref went missing`);
      return;
    }

    const t = time(state.clock);
    planeMaterial.opacity = Math.max(0, Math.min((t - 1) / OPACITY_ANIM_S, diagram.opacity ?? 1));

    const edges = edgesRef.current;
    if(edges != null) {
      edges.material.opacity = Math.max(0, Math.min(t / (OPACITY_ANIM_S * 1.5), 1));
    }
  });

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} renderOrder={height === 0 ? 1 : undefined}>
      <meshLambertMaterial
        color={diagram.color}
        ref={planeMaterialRef}
        depthWrite={height > 0}
        side={DoubleSide}
        transparent
      />
      {diagram.opacity == null && (
        <Edges
          ref={edgesRef}
          lineWidth={2}
          color={new Color(diagram.color).offsetHSL(0, -0.5, -0.5)}
          transparent
        />
      )}
    </mesh>
  );
};


export const DiagramLabel = ({ diagram }: { diagram: Diagram }) => {
  const time = useAnimationTime();
  const materialRef = useRef<Mesh & { fillOpacity: number }>(null);

  useFrame((state) => {
    const material = materialRef.current;
    if(material == null) {
      return;
    }

    const t = time(state.clock);
    material.fillOpacity = Math.max(0, Math.min(1, t / 5 / OPACITY_ANIM_S));
  });

  const [width, height, depth] = diagram.size;
  const front = diagram.text === "front";
  const position: Vector3Tuple = front
    ? [-width / 2 + 0.2, height / 2 - 0.25, depth / 2 + 0.05]
    : [-width / 2 + 0.5, height + 0.01, depth / 2 - 0.5];

  return (
    <Text
      ref={materialRef}
      font="/s/adv2026/RedditSans-Regular-Adv2026Sub.woff"
      renderOrder={1}
      color={new Color(diagram.color).offsetHSL(0, -0.5, -0.6)}
      position={position}
      rotation={front ? [0, 0, 0] : [-Math.PI / 2, 0, 0]}
      anchorX="left"
      anchorY="bottom-baseline"
      fontSize={0.8}
      characters={textCharsets}
    >
      {diagramLabel(diagram.id)}
      <meshBasicMaterial transparent depthWrite={false} side={DoubleSide} />
    </Text>
  );
};

function useAnimationTime() {
  const depth = useContext(Depth);
  const index = useContext(Index);
  const readyTiming = useContext(CanvasReadyTimingContext);

  // deprecation: Only clock is exposed via rootState
  return (clock: Clock) => {
    if(readyTiming?.current == null) {
      return 0;
    }
    return (clock.elapsedTime - readyTiming.current) - (depth * 0.2 + index * 0.05);
  };
}

const curve = new CubicBezierCurve(
  new Vector2(0, 0),
  new Vector2(.05,.51), new Vector2(.09,1),
  new Vector2(1, 1),
);

export function lerpNicely(t: number): number {
  if(t < 0) { return 0; }
  if(t > 1) { return 1; }

  return curve.getPoint(t).y;
}
