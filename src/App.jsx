import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRef } from 'react';

function RotatingFrame() {
  const mesh = useRef();
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.15;
    }
  });
  return (
    <mesh ref={mesh}>
      <boxGeometry args={[3, 2, 0.1]} />
      <meshStandardMaterial attach="material" color={'#ff0000'} emissive={'#aa0000'} />
    </mesh>
  );
}

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: 'black' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} onCreated={({ gl }) => gl.setPixelRatio(window.devicePixelRatio)}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 5]} intensity={1} />
        <RotatingFrame />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}