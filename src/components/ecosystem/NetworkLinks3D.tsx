'use client';

import { Line } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { LayerId, NETWORK_LINKS, NetworkLink } from './ecosystemData';

function buildCurve(
  fromPos: [number, number, number],
  toPos: [number, number, number]
) {
  const start = new THREE.Vector3(...fromPos);
  const end = new THREE.Vector3(...toPos);
  const mid = start.clone().add(end).multiplyScalar(0.5);
  mid.y += 0.35;
  mid.z += 0.22;
  return new THREE.QuadraticBezierCurve3(start, mid, end);
}

function LinkBeam({
  link,
  active,
  dimmed,
  paused,
  speedOffset,
}: {
  link: NetworkLink;
  active: boolean;
  dimmed: boolean;
  paused: boolean;
  speedOffset: number;
}) {
  const packetRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const { curve, points } = useMemo(() => {
    const c = buildCurve(link.fromPos, link.toPos);
    return {
      curve: c,
      points: c.getPoints(32).map((p) => [p.x, p.y, p.z] as [number, number, number]),
    };
  }, [link.fromPos, link.toPos]);

  useFrame(({ clock }) => {
    if (paused) return;
    const speed = link.kind === 'optical' ? 0.36 : link.kind === 'rf' ? 0.26 : 0.18;
    const t = (clock.getElapsedTime() * (speed + speedOffset) + speedOffset * 3) % 1;
    const pt = curve.getPoint(t);

    if (packetRef.current) {
      packetRef.current.position.copy(pt);
    }
    if (ringRef.current && link.kind === 'acoustic') {
      ringRef.current.position.copy(pt);
      const pulse = 0.7 + Math.sin(clock.getElapsedTime() * 4) * 0.25;
      ringRef.current.scale.setScalar(pulse);
    }
  });

  const isOptical = link.kind === 'optical';
  const isAcoustic = link.kind === 'acoustic';
  const baseOpacity = isOptical ? 0.42 : isAcoustic ? 0.36 : 0.28;
  const opacity = active ? 0.9 : dimmed ? 0.08 : baseOpacity;

  return (
    <group>
      <Line
        points={points}
        color={isAcoustic ? '#7BC5B8' : link.color}
        lineWidth={active ? 1.65 : isOptical ? 1.05 : 0.85}
        transparent
        opacity={opacity}
      />

      {!dimmed && (
        <mesh ref={packetRef} position={link.fromPos}>
          <sphereGeometry args={[active ? 0.06 : isOptical ? 0.042 : 0.048, 10, 10]} />
          <meshBasicMaterial color={isAcoustic ? '#7BC5B8' : link.color} />
        </mesh>
      )}

      {!dimmed && isAcoustic && (
        <mesh ref={ringRef} position={link.fromPos} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.09, 0.12, 16]} />
          <meshBasicMaterial
            color="#7BC5B8"
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}

export function NetworkLinks3D({
  visible,
  focusedLayer,
  hoveredNodeId,
  paused,
}: {
  visible: boolean;
  focusedLayer: LayerId | null;
  hoveredNodeId: string | null;
  paused: boolean;
}) {
  if (!visible) return null;

  return (
    <group>
      {NETWORK_LINKS.map((link, idx) => {
        const matchesNode =
          hoveredNodeId !== null &&
          (link.from === hoveredNodeId || link.to === hoveredNodeId);
        const matchesLayer =
          focusedLayer !== null &&
          focusedLayer !== 'all' &&
          link.layers.includes(focusedLayer);

        const active = matchesNode || matchesLayer;
        const dimmed =
          (hoveredNodeId !== null && !matchesNode) ||
          (hoveredNodeId === null &&
            focusedLayer !== null &&
            focusedLayer !== 'all' &&
            !matchesLayer);

        return (
          <LinkBeam
            key={link.id}
            link={link}
            active={active}
            dimmed={dimmed}
            paused={paused}
            speedOffset={(idx % 5) * 0.035}
          />
        );
      })}
    </group>
  );
}
