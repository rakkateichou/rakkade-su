"use client";

import {
  Float,
  OrbitControls,
  PerspectiveCamera,
  useGLTF,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";

// Imported as an asset so it gets a hashed URL that browsers can cache forever.
const treeUrl = new URL("../_assets/sakura.glb", import.meta.url).href;

function Sakura({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF(treeUrl, false);

  useEffect(() => {
    const frame = requestAnimationFrame(onReady);
    return () => cancelAnimationFrame(frame);
  }, [onReady]);

  return <primitive object={scene} />;
}

export default function TreeScene({ onReady }: { onReady: () => void }) {
  return (
    <Canvas dpr={[1, 2]}>
      <ambientLight intensity={1.15} />
      <PerspectiveCamera makeDefault position={[-25, 35, 60]} />
      <OrbitControls enablePan={false} minDistance={67} maxDistance={67} />
      <Float rotationIntensity={0.6} speed={3}>
        <Suspense fallback={null}>
          <Sakura onReady={onReady} />
        </Suspense>
      </Float>
    </Canvas>
  );
}
