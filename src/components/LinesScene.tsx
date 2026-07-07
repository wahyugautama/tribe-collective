import { Line, OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import type { ThreeEvent } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type LineDefinition = {
  direction: THREE.Vector3;
  color: string;
  hoverColor: string;
};

const LINE_LENGTH = 8;
const lineDefinitions: LineDefinition[] = [
  { direction: new THREE.Vector3(1, 0, 0), color: '#48d7ff', hoverColor: '#a3f0ff' },
  { direction: new THREE.Vector3(0, 1, 0), color: '#8b72ff', hoverColor: '#c2b5ff' },
  { direction: new THREE.Vector3(0, 0, 1), color: '#ff4fd8', hoverColor: '#ff9aeb' },
  { direction: new THREE.Vector3(1, 1, 0).normalize(), color: '#46f0bd', hoverColor: '#a0ffe2' },
  { direction: new THREE.Vector3(1, 0, 1).normalize(), color: '#ff9f43', hoverColor: '#ffd099' },
  { direction: new THREE.Vector3(0, 1, -1).normalize(), color: '#f8ef67', hoverColor: '#fffbb0' },
];

function Pulse({ direction, color }: Pick<LineDefinition, 'direction' | 'color'>) {
  const pulse = useRef<THREE.Mesh>(null);
  const startedAt = useRef(0);

  useFrame(({ clock }) => {
    if (!pulse.current) return;
    const elapsed = clock.elapsedTime;
    if (startedAt.current === 0) startedAt.current = elapsed;
    const progress = ((elapsed - startedAt.current) * 0.7) % 1;
    pulse.current.position.copy(direction).multiplyScalar(progress * LINE_LENGTH * 0.5);
    const fade = Math.sin(progress * Math.PI);
    pulse.current.scale.setScalar(0.55 + fade * 0.75);
    (pulse.current.material as THREE.MeshBasicMaterial).opacity = fade;
  });

  return (
    <mesh ref={pulse}>
      <sphereGeometry args={[0.075, 16, 16]} />
      <meshBasicMaterial color={color} transparent opacity={0} toneMapped={false} />
    </mesh>
  );
}

function LuminousLine({ definition, index }: { definition: LineDefinition; index: number }) {
  const [hovered, setHovered] = useState(false);
  const halfVector = definition.direction.clone().multiplyScalar(LINE_LENGTH / 2);
  const points: [THREE.Vector3, THREE.Vector3] = [halfVector.clone().negate(), halfVector];

  const handlePointer = (event: ThreeEvent<PointerEvent>, hovering: boolean) => {
    event.stopPropagation();
    setHovered(hovering);
  };

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = 'pointer';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hovered]);

  return (
    <group>
      <Line
        points={points}
        color={hovered ? definition.hoverColor : definition.color}
        lineWidth={hovered ? 7 : 3.5}
        transparent
        opacity={hovered ? 1 : 0.78}
        onPointerOver={(event) => handlePointer(event, true)}
        onPointerOut={(event) => handlePointer(event, false)}
        renderOrder={index}
      />
      {hovered && <Pulse direction={definition.direction} color={definition.hoverColor} />}
    </group>
  );
}

function Structure() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.09;
    group.current.rotation.x += delta * 0.025;
  });

  return (
    <group ref={group}>
      {lineDefinitions.map((definition, index) => (
        <LuminousLine key={index} definition={definition} index={index} />
      ))}
      <mesh>
        <sphereGeometry args={[0.13, 32, 32]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <pointLight color="#9ae8ff" intensity={3} distance={3} />
    </group>
  );
}

export default function LinesScene() {
  return (
    <Canvas
      camera={{ position: [5.2, 3.7, 5.2], fov: 48, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
      onPointerMissed={() => {
        document.body.style.cursor = '';
      }}
    >
      <color attach="background" args={['#05060a']} />
      <fog attach="fog" args={['#05060a', 9, 18]} />
      <Structure />
      <OrbitControls
        enableDamping
        dampingFactor={0.06}
        enablePan={false}
        minDistance={4}
        maxDistance={12}
      />
    </Canvas>
  );
}
