import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { ShaderMaterial } from "three";

// All the movement happens in here, so each frame only has to send the time.
const vertexShader = /* glsl */ `
  attribute vec4 seed;
  uniform float time;
  uniform float viewportHeight;
  varying float glow;

  void main() {
    float t = time * (0.25 + seed.w * 0.3) + seed.x * 40.0;
    vec3 drift = vec3(
      sin(t) + 0.5 * sin(t * 2.3 + seed.y * 6.0),
      sin(t * 1.3 + seed.z * 6.0) * 0.8,
      cos(t * 0.8) + 0.5 * cos(t * 1.9 + seed.x * 6.0)
    );
    vec4 view = modelViewMatrix * vec4(position + drift * 2.5, 1.0);
    gl_Position = projectionMatrix * view;

    // Each one blinks on its own, and fades out before the canvas cuts it off.
    float blink = 0.5 + 0.5 * sin(time * (0.8 + seed.y * 1.2) + seed.z * 30.0);
    vec2 edge = abs(gl_Position.xy / gl_Position.w);
    glow = blink * blink
      * (1.0 - smoothstep(0.8, 0.95, max(edge.x, edge.y)));

    gl_PointSize = (2.6 + seed.w * 1.8) * viewportHeight / -view.z;
  }
`;

const fragmentShader = /* glsl */ `
  varying float glow;

  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float halo = pow(max(1.0 - d, 0.0), 2.5);
    float core = 1.0 - smoothstep(0.1, 0.24, d);
    // Amber when dim, nearly white at its brightest.
    vec3 color = mix(vec3(1.0, 0.66, 0.2), vec3(1.0, 0.96, 0.7), core * glow);
    gl_FragColor = vec4(color, (halo * 0.6 + core) * glow);
  }
`;

/** Glowing dots that drift around the tree, drawn together in one call. */
export default function Fireflies({ count = 26 }: { count?: number }) {
  const material = useRef<ShaderMaterial>(null);

  const [positions, seeds] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 4).map(() => Math.random());

    for (let i = 0; i < count; i++) {
      // Spread over a ring, so they surround the tree instead of filling it.
      const angle = ((i + Math.random()) / count) * Math.PI * 2;
      const radius = 9 + Math.random() * 11;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -7 + Math.random() * 25;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return [positions, seeds];
  }, [count]);

  const uniforms = useMemo(
    () => ({ time: { value: 0 }, viewportHeight: { value: 1 } }),
    [],
  );

  useFrame(({ clock, gl }) => {
    if (!material.current) return;
    material.current.uniforms.time.value = clock.elapsedTime;
    material.current.uniforms.viewportHeight.value = gl.domElement.height;
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-seed" args={[seeds, 4]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        blending={2} // additive
        depthWrite={false}
        transparent
      />
    </points>
  );
}
