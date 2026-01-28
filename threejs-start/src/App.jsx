import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, useTexture } from "@react-three/drei";

/* 🌍 Earth Component */
function Earth() {
  const earthRef = useRef();
  const texture = useTexture("/src/assets/earth.jpg");

  useFrame(() => {
    earthRef.current.rotation.y += 0.002;
  });

  return (
    <mesh ref={earthRef}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
}

export default function App() {
  return (
    <div style={{ height: "100vh", width: "100vw", background: "black" }}>
      <Canvas camera={{ position: [0, 0, 6] }}>
        {/* 🌟 Background Stars */}
        <Stars radius={100} depth={50} count={5000} factor={4} />

        {/* 💡 Lights */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 3, 5]} intensity={1} />

        {/* 🌍 Earth */}
        <Earth />

        {/* 🎥 Camera Control */}
        <OrbitControls enableZoom={true} />
      </Canvas>
    </div>
  );
}
