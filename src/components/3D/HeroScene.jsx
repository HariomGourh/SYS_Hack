import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

const Particles = () => {
     const ref = useRef();

     const [positions] = useMemo(() => {
          const count = 5000; // Increased density
          const positions = new Float32Array(count * 3);
          for (let i = 0; i < count; i++) {
               const theta = Math.random() * Math.PI * 2;
               const phi = Math.acos((Math.random() * 2) - 1);
               const r = 1.0 + Math.pow(Math.random(), 2) * 2.5; // Deeper spread
               positions[i * 3] = r * Math.sin(phi) * Math.cos(theta); // x
               positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta); // y
               positions[i * 3 + 2] = r * Math.cos(phi); // z
          }
          return [positions];
     }, []);

     useFrame((state, delta) => {
          ref.current.rotation.x -= delta / 20;
          ref.current.rotation.y -= delta / 30;

          const mouseX = (state.mouse.x * Math.PI) / 8;
          const mouseY = (state.mouse.y * Math.PI) / 8;
          ref.current.rotation.x += (mouseY - ref.current.rotation.x) * 0.05;
          ref.current.rotation.y += (mouseX - ref.current.rotation.y) * 0.05;
     });

     return (
          <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
               <PointMaterial
                    transparent
                    color="#00f3ff"
                    size={0.015}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={2} // Additive blending for glow
               />
          </Points>
     );
};

const HeroScene = () => {
     return (
          <div className="hero-scene-container" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0, pointerEvents: 'none' }}>
               <Canvas camera={{ position: [0, 0, 3] }}>
                    <Particles />
               </Canvas>
          </div>
     );
};

export default HeroScene;
