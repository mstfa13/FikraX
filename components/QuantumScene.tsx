/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Cylinder, Stars, Environment, Box, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

const DigitalElement = ({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.position.y = position[1] + Math.sin(t * 1.5 + position[0]) * 0.2;
      ref.current.rotation.x = t * 0.2;
      ref.current.rotation.y = t * 0.3;
      ref.current.rotation.z = t * 0.1;
    }
  });

  return (
    <Icosahedron ref={ref} args={[1, 1]} position={position} scale={scale}>
      <meshStandardMaterial
        color={color}
        metalness={1}
        roughness={0.1}
        wireframe
        emissive={color}
        emissiveIntensity={0.46}
      />
    </Icosahedron>
  );
};

const AbstractRing = ({ radius, color, speed = 0.05 }: { radius: number, color: string, speed?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
       const t = state.clock.getElapsedTime();
       ref.current.rotation.x = Math.sin(t * 0.1) * 0.2;
       ref.current.rotation.y = t * speed;
    }
  });

  return (
    <Torus ref={ref} args={[radius, 0.01, 6, 128]} rotation={[Math.PI / 2, 0, 0]}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} transparent opacity={0.4} />
    </Torus>
  );
}

function FirstFrame({ready}:{ready:()=>void}) {
  const sent = useRef(false);
  useFrame(()=>{if(!sent.current){sent.current=true;requestAnimationFrame(ready)}});
  return null;
}
export const HeroScene = ({ready, active}:{ready:()=>void, active:boolean}) => {
  return (
    <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
      <Canvas frameloop={active?'always':'never'} dpr={[1,1.35]} gl={{antialias:true, powerPreference:'low-power'}} camera={{ position: [0, 0, 10], fov: 45 }}>
        <color attach="background" args={['#0c0a09']} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#C5A059" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#444" />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <DigitalElement position={[0, 0, 0]} color="#C5A059" scale={2} />
          <AbstractRing radius={4.5} color="#C5A059" speed={0.03} />
          <AbstractRing radius={5.5} color="#888" speed={-0.02} />
        </Float>
        
        <Float speed={3} rotationIntensity={1} floatIntensity={1}>
           <DigitalElement position={[-6, 3, -4]} color="#C5A059" scale={0.6} />
           <DigitalElement position={[6, -3, -5]} color="#444" scale={0.8} />
           <DigitalElement position={[3, 5, -6]} color="#C5A059" scale={0.4} />
           <DigitalElement position={[-4, -4, -3]} color="#888" scale={0.5} />
        </Float>

        <Stars radius={100} depth={50} count={1800} factor={4} saturation={0} fade speed={1} />
        {/* Keep reflections local. The distant HDR preset previously blocked the whole scene. */}
        <hemisphereLight args={['#ffedd3','#504335',0.7]} />
        <directionalLight color="#ffdfa0" position={[2,3,5]} intensity={1.4}/>
        <FirstFrame ready={ready}/>
      </Canvas>
    </div>
  );
};

export const StudioScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={5} color="#C5A059" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#888" />
        <Environment preset="studio" />
        
        <Float rotationIntensity={0.8} floatIntensity={0.8} speed={2}>
          <group>
            {/* Central Core */}
            <Icosahedron args={[1, 15]}>
              <meshStandardMaterial color="#1a1a1a" metalness={1} roughness={0.05} envMapIntensity={2} />
            </Icosahedron>
            
            {/* Outer Wireframe */}
            <Icosahedron args={[1.2, 1]}>
              <meshStandardMaterial color="#C5A059" wireframe transparent opacity={0.3} />
            </Icosahedron>
            
            {/* Orbiting Nodes */}
            {[...Array(12)].map((_, i) => (
              <group key={i} rotation={[
                Math.sin(i * 0.5) * Math.PI,
                Math.cos(i * 0.3) * Math.PI,
                i * 0.1
              ]}>
                <Sphere args={[0.04, 16, 16]} position={[2, 0, 0]}>
                  <meshStandardMaterial color="#C5A059" emissive="#C5A059" emissiveIntensity={2} />
                </Sphere>
                <Box args={[0.1, 0.1, 0.1]} position={[2.2, 0.2, 0]}>
                   <meshStandardMaterial color="#888" metalness={1} />
                </Box>
              </group>
            ))}
            
            <Torus args={[2.5, 0.005, 16, 200]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color="#C5A059" transparent opacity={0.2} />
            </Torus>
            <Torus args={[2.8, 0.005, 16, 200]} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
              <meshStandardMaterial color="#888" transparent opacity={0.1} />
            </Torus>
          </group>
        </Float>
      </Canvas>
    </div>
  );
}
