"use client";

import {
  BakeShadows,
  OrbitControls,
  PerformanceMonitor,
  PerspectiveCamera,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  type ReactNode,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  DirectionalLight,
  Group,
  Mesh,
  MeshStandardMaterial,
} from "three";
import Fireflies from "./fireflies";

// Imported as an asset so it gets a hashed URL that browsers can cache forever.
const treeUrl = new URL("../_assets/sakura.glb", import.meta.url).href;

function Sakura({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF(treeUrl, false);

  const tree = useMemo(() => {
    scene.traverse((object) => {
      if (!("isMesh" in object)) return;
      const mesh = object as Mesh<Mesh["geometry"], MeshStandardMaterial>;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      // The file has no normals. Blocks are flat-shaded without them, but
      // shadows need them.
      mesh.geometry.computeVertexNormals();

      // Cut the leaves and vines out instead of blending them, which would
      // draw them twice and give them square shadows.
      if (mesh.material.name === "Grass") {
        mesh.material.transparent = false;
        mesh.material.alphaTest = 0.5;
      }
    });
    return scene;
  }, [scene]);

  useEffect(() => {
    const frame = requestAnimationFrame(onReady);
    return () => cancelAnimationFrame(frame);
  }, [onReady]);

  return <primitive object={tree} />;
}

/**
 * A warm low sun. Its shadows are drawn once and then reused, which works
 * because the light floats together with the tree. Only the direction they are
 * projected from has to be kept up to date.
 */
function Sun() {
  const light = useRef<DirectionalLight>(null);

  useFrame(() => {
    const sun = light.current;
    if (!sun) return;
    sun.updateWorldMatrix(true, false);
    sun.shadow.camera.up.set(0, 1, 0).transformDirection(sun.matrixWorld);
    sun.shadow.updateMatrices(sun);
  });

  return (
    <directionalLight
      ref={light}
      castShadow
      position={[-38, 46, 26]}
      color="#ffd2a1"
      intensity={3.4}
      shadow-mapSize={[1024, 1024]}
      shadow-bias={-0.002}
      shadow-normalBias={0.15}
    >
      <orthographicCamera
        attach="shadow-camera"
        args={[-32, 32, 32, -32, 20, 110]}
      />
    </directionalLight>
  );
}

/**
 * Rocks the island gently. It holds still at first, in the same pose as the
 * still image, so the swap between the two can't be seen.
 */
function Sway({ children }: { children: ReactNode }) {
  const group = useRef<Group>(null);
  const time = useRef(-0.6);

  useFrame((_, delta) => {
    time.current += delta;
    const t = Math.max(time.current, 0);
    group.current?.rotation.set(
      Math.sin(t * 0.6) * 0.06,
      Math.sin(t * 0.45) * 0.08,
      Math.sin(t * 0.5) * 0.03,
    );
  });

  return <group ref={group}>{children}</group>;
}

export default function TreeScene({ onReady }: { onReady: () => void }) {
  const [sharpness, setSharpness] = useState(2);

  return (
    // A finger can still scroll the page up and down from the tree.
    <Canvas
      dpr={[1, sharpness]}
      shadows
      className="cursor-grab touch-pan-y! active:cursor-grabbing"
    >
      <PerformanceMonitor onDecline={() => setSharpness(1)} />
      {/* The sky above and the glow of the horizon below. */}
      <hemisphereLight args={["#cbc6ff", "#a34e62", 1.6]} />
      {/* Aimed a little above the middle, which leaves room over the canopy. */}
      <PerspectiveCamera makeDefault position={[-22.7, 32.8, 54.5]} />
      <OrbitControls target={[0, 1, 0]} enablePan={false} enableZoom={false} />
      <Suspense fallback={null}>
        <Sway>
          <Sun />
          {/* The fireflies' glow on the trunk. */}
          <pointLight
            position={[-6, 8, 12]}
            color="#ffb056"
            intensity={260}
            distance={34}
          />
          <Sakura onReady={onReady} />
          <BakeShadows />
        </Sway>
      </Suspense>
      <Fireflies count={18} />
    </Canvas>
  );
}
