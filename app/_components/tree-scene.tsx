"use client";

import {
  BakeShadows,
  Float,
  OrbitControls,
  PerspectiveCamera,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import type { DirectionalLight, Mesh, MeshStandardMaterial } from "three";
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

export default function TreeScene({ onReady }: { onReady: () => void }) {
  return (
    <Canvas dpr={[1, 2]} shadows>
      <hemisphereLight args={["#cbc6ff", "#6b4350", 1.6]} />
      <PerspectiveCamera makeDefault position={[-25, 35, 60]} />
      <OrbitControls enablePan={false} minDistance={67} maxDistance={67} />
      <Float rotationIntensity={0.6} speed={3}>
        <Suspense fallback={null}>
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
        </Suspense>
      </Float>
      <Fireflies />
    </Canvas>
  );
}
