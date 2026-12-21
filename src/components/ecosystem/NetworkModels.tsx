'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  createBrushedMetalTexture,
  createMliFoilTexture,
  createParabolicDishGeometry,
  createSolarPanelTextures,
  createSubHullGeometry,
} from './pbrTextures';

interface NodeVisualProps {
  position: [number, number, number];
  highlighted: boolean;
  dimmed: boolean;
  paused: boolean;
  onHover: (hovered: boolean) => void;
  onClick: () => void;
}

/* --------------------------------------------------------------------------
   1. GEO & LEO Spacecraft (PBR Solar Wings, Gold MLI, Lathe Dishes, Hinges)
   -------------------------------------------------------------------------- */
export function SatelliteModel({
  position,
  highlighted,
  dimmed,
  paused,
  variant = 'leo',
  speed = 0.25,
  onHover,
  onClick,
}: NodeVisualProps & { variant?: 'geo' | 'leo'; speed?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const isGeo = variant === 'geo';

  const { solarTex, mliBump, aluBump, dishGeo, secondaryDishGeo } = useMemo(() => {
    return {
      solarTex: createSolarPanelTextures(),
      mliBump: createMliFoilTexture(),
      aluBump: createBrushedMetalTexture(),
      dishGeo: createParabolicDishGeometry(isGeo ? 0.28 : 0.2, isGeo ? 0.1 : 0.075),
      secondaryDishGeo: createParabolicDishGeometry(0.18, 0.065),
    };
  }, [isGeo]);

  useFrame(({ clock }) => {
    if (paused || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * speed) * 0.22 + (isGeo ? 0.08 : -0.18);
    groupRef.current.position.y = position[1] + Math.sin(t * speed * 1.4) * 0.06;
  });

  const op = dimmed ? 0.38 : 1;
  const wingLen = isGeo ? 1.65 : 1.25;
  const wingW = isGeo ? 0.58 : 0.44;

  return (
    <group
      ref={groupRef}
      position={position}
      scale={isGeo ? 1.12 : 0.92}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(true);
      }}
      onPointerOut={() => onHover(false)}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* Brushed Aluminium Main Spacecraft Bus */}
      <mesh castShadow>
        {isGeo ? (
          <boxGeometry args={[0.56, 0.66, 0.52]} />
        ) : (
          <cylinderGeometry args={[0.25, 0.29, 0.52, 8]} />
        )}
        <meshStandardMaterial
          color={highlighted ? '#F3EFE4' : '#D2D7D3'}
          metalness={0.86}
          roughness={0.26}
          bumpMap={aluBump}
          bumpScale={0.008}
          transparent
          opacity={op}
        />
      </mesh>

      {/* Gold MLI Crinkled Thermal Foil Blanket */}
      <mesh position={[0, -0.06, 0]}>
        {isGeo ? (
          <boxGeometry args={[0.58, 0.32, 0.54]} />
        ) : (
          <cylinderGeometry args={[0.27, 0.28, 0.24, 8]} />
        )}
        <meshStandardMaterial
          color="#D9A13B"
          metalness={0.92}
          roughness={0.28}
          bumpMap={mliBump}
          bumpScale={0.025}
          transparent
          opacity={op}
        />
      </mesh>

      {/* White Thermal Radiator Panels (Front & Back) */}
      <mesh position={[0, 0.16, 0.27]}>
        <boxGeometry args={[0.38, 0.22, 0.02]} />
        <meshStandardMaterial color="#EFECE3" metalness={0.18} roughness={0.35} transparent opacity={op} />
      </mesh>

      {/* Nadir Payload Deck + Parabolic Reflector Dishes */}
      <group position={[0, -0.35, 0]}>
        <mesh>
          <cylinderGeometry args={[0.14, 0.18, 0.08, 16]} />
          <meshStandardMaterial color="#8B948F" metalness={0.85} roughness={0.28} />
        </mesh>

        {/* Primary Parabolic Dish (LatheGeometry) */}
        <group
          position={[isGeo ? -0.18 : 0, -0.14, 0.1]}
          rotation={[Math.PI * 0.72, 0, isGeo ? 0.22 : 0]}
        >
          <mesh geometry={dishGeo}>
            <meshStandardMaterial
              color="#ECE9DF"
              metalness={0.62}
              roughness={0.24}
              side={THREE.DoubleSide}
              transparent
              opacity={op}
            />
          </mesh>
          {/* Tripod Feed Horn */}
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.02, 0.032, 0.2, 8]} />
            <meshStandardMaterial color="#D9A13B" metalness={0.88} roughness={0.24} />
          </mesh>
        </group>

        {/* Secondary Ka-Band Reflector for GEO */}
        {isGeo && (
          <group position={[0.24, -0.1, 0.08]} rotation={[Math.PI * 0.78, 0, -0.25]}>
            <mesh geometry={secondaryDishGeo}>
              <meshStandardMaterial
                color="#ECE9DF"
                metalness={0.62}
                roughness={0.24}
                side={THREE.DoubleSide}
                transparent
                opacity={op}
              />
            </mesh>
          </group>
        )}
      </group>

      {/* Zenith Star Tracker & S-Band Antenna */}
      <mesh position={[0.14, 0.38, 0.12]} rotation={[0.35, 0, -0.2]}>
        <cylinderGeometry args={[0.042, 0.056, 0.14, 12]} />
        <meshStandardMaterial color="#2C3532" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[-0.14, 0.41, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 0.22, 8]} />
        <meshStandardMaterial color="#D8DFE2" metalness={0.88} roughness={0.2} />
      </mesh>
      <mesh position={[-0.14, 0.53, 0]}>
        <sphereGeometry args={[0.03, 10, 10]} />
        <meshBasicMaterial color={highlighted ? '#E5A952' : '#B7DF8A'} />
      </mesh>

      {/* Dual Articulated Solar Array Wings — Tilted toward camera/sun so PV cells are clearly visible */}
      {([-1, 1] as const).map((side) => (
        <group
          key={side}
          position={[side * (wingLen / 2 + 0.36), 0.02, 0]}
          rotation={[0.58, 0, 0]}
        >
          {/* Deployment Yoke & Hinge */}
          <mesh position={[-side * (wingLen / 2 + 0.11), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.026, 0.026, 0.24, 8]} />
            <meshStandardMaterial color="#C8D0CC" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh position={[-side * (wingLen / 2 + 0.01), 0, 0]}>
            <boxGeometry args={[0.05, 0.06, wingW * 0.52]} />
            <meshStandardMaterial color="#9BA6A0" metalness={0.82} roughness={0.28} />
          </mesh>

          {/* Backing Frame */}
          <mesh castShadow>
            <boxGeometry args={[wingLen, 0.022, wingW]} />
            <meshStandardMaterial
              color="#BFC8C2"
              metalness={0.82}
              roughness={0.25}
              transparent
              opacity={op}
            />
          </mesh>

          {/* Photovoltaic Silicon Glass Top Surface */}
          <mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[wingLen - 0.06, wingW - 0.05]} />
            <meshPhysicalMaterial
              map={solarTex.map}
              bumpMap={solarTex.bumpMap}
              bumpScale={0.012}
              metalness={0.45}
              roughness={0.14}
              clearcoat={0.9}
              clearcoatRoughness={0.1}
              emissive={highlighted ? '#244A34' : '#081524'}
              emissiveIntensity={highlighted ? 0.35 : 0.12}
              transparent
              opacity={op}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* --------------------------------------------------------------------------
   2. HAPS — Stratospheric Solar Aircraft
   -------------------------------------------------------------------------- */
export function HapsModel({
  position,
  highlighted,
  dimmed,
  paused,
  onHover,
  onClick,
}: NodeVisualProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coneRef = useRef<THREE.Mesh>(null);
  const prop1Ref = useRef<THREE.Mesh>(null);
  const prop2Ref = useRef<THREE.Mesh>(null);

  const solarTex = useMemo(() => createSolarPanelTextures(), []);

  useFrame(({ clock }) => {
    if (paused || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.x = position[0] + Math.sin(t * 0.3) * 0.34;
    groupRef.current.position.y = position[1] + Math.cos(t * 0.45) * 0.07;
    groupRef.current.rotation.z = Math.sin(t * 0.3) * 0.04;
    if (prop1Ref.current) prop1Ref.current.rotation.x = t * 18;
    if (prop2Ref.current) prop2Ref.current.rotation.x = -t * 18;
    if (coneRef.current) {
      const mat = coneRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = highlighted ? 0.13 : 0.05 + Math.sin(t * 1.4) * 0.01;
    }
  });

  const op = dimmed ? 0.38 : 1;

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(true);
      }}
      onPointerOut={() => onHover(false)}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* Composite Fuselage */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.07, 0.78, 8, 16]} />
        <meshStandardMaterial color="#EFECE3" metalness={0.35} roughness={0.3} transparent opacity={op} />
      </mesh>
      {/* Ventral Ka-band Radome */}
      <mesh position={[0.05, -0.068, 0]}>
        <sphereGeometry args={[0.082, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial color="#D9A13B" metalness={0.7} roughness={0.28} />
      </mesh>
      {/* Tail Boom & V-Tail */}
      <mesh position={[-0.55, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.03, 0.55, 8]} />
        <meshStandardMaterial color="#B8C2BA" metalness={0.78} roughness={0.28} />
      </mesh>
      <mesh position={[-0.78, 0.12, 0.1]} rotation={[0.45, 0, -0.2]}>
        <boxGeometry args={[0.16, 0.22, 0.018]} />
        <meshStandardMaterial color="#EAE6DA" metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[-0.78, 0.12, -0.1]} rotation={[-0.45, 0, -0.2]}>
        <boxGeometry args={[0.16, 0.22, 0.018]} />
        <meshStandardMaterial color="#EAE6DA" metalness={0.4} roughness={0.35} />
      </mesh>

      {/* High-Aspect Wing + Photovoltaic Top Skin */}
      <mesh position={[0.04, 0.055, 0]} castShadow>
        <boxGeometry args={[0.38, 0.022, 2.65]} />
        <meshStandardMaterial color="#D6D3C8" metalness={0.5} roughness={0.3} transparent opacity={op} />
      </mesh>
      <mesh position={[0.04, 0.068, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.32, 2.55]} />
        <meshPhysicalMaterial
          map={solarTex.map}
          bumpMap={solarTex.bumpMap}
          bumpScale={0.01}
          metalness={0.45}
          roughness={0.16}
          clearcoat={0.8}
          transparent
          opacity={op}
        />
      </mesh>

      {/* Twin Motor Nacelles & Propellers */}
      {[-0.65, 0.65].map((zOff, idx) => (
        <group key={zOff} position={[0.22, 0.04, zOff]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.028, 0.034, 0.18, 10]} />
            <meshStandardMaterial color="#C8D0CC" metalness={0.82} roughness={0.26} />
          </mesh>
          <mesh ref={idx === 0 ? prop1Ref : prop2Ref} position={[0.1, 0, 0]}>
            <boxGeometry args={[0.012, 0.24, 0.024]} />
            <meshStandardMaterial color="#F3EFE4" metalness={0.5} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Volumetric Coverage Cone */}
      <mesh ref={coneRef} position={[0, -1.5, 0]}>
        <coneGeometry args={[1.75, 2.9, 36, 1, true]} />
        <meshBasicMaterial
          color="#B7DF8A"
          transparent
          opacity={0.05}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   3. UAV Quad-Rotor Relay
   -------------------------------------------------------------------------- */
export function UavModel({
  position,
  highlighted,
  dimmed,
  paused,
  phase = 0,
  onHover,
  onClick,
}: NodeVisualProps & { phase?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const rotorRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame(({ clock }) => {
    if (paused || !groupRef.current) return;
    const t = clock.getElapsedTime() + phase;
    groupRef.current.position.x = position[0] + Math.sin(t * 0.6) * 0.24;
    groupRef.current.position.y = position[1] + Math.sin(t * 1.05) * 0.08;
    groupRef.current.position.z = position[2] + Math.cos(t * 0.6) * 0.16;
    rotorRefs.current.forEach((r, i) => {
      if (r) r.rotation.y = t * (i % 2 === 0 ? 22 : -22);
    });
  });

  const rotorOffsets: Array<[number, number, number]> = [
    [-0.25, 0.05, -0.25],
    [0.25, 0.05, -0.25],
    [-0.25, 0.05, 0.25],
    [0.25, 0.05, 0.25],
  ];

  const op = dimmed ? 0.38 : 1;

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(true);
      }}
      onPointerOut={() => onHover(false)}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <mesh>
        <boxGeometry args={[0.25, 0.068, 0.18]} />
        <meshStandardMaterial
          color={highlighted ? '#E5A952' : '#D9D6CA'}
          metalness={0.55}
          roughness={0.32}
          transparent
          opacity={op}
        />
      </mesh>
      <mesh position={[0, 0.052, 0]}>
        <boxGeometry args={[0.14, 0.045, 0.12]} />
        <meshStandardMaterial color="#273230" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0.04, -0.065, 0.04]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#18201E" metalness={0.8} roughness={0.2} />
      </mesh>
      {[-0.1, 0.1].map((zOff) => (
        <mesh key={zOff} position={[0, -0.09, zOff]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.28, 6]} />
          <meshStandardMaterial color="#8A968E" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[-0.08, 0.11, 0]}>
        <cylinderGeometry args={[0.006, 0.008, 0.14, 6]} />
        <meshStandardMaterial color="#B7DF8A" metalness={0.5} roughness={0.3} />
      </mesh>
      {rotorOffsets.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh
            position={[-pos[0] * 0.48, -0.025, -pos[2] * 0.48]}
            rotation={[0, idx === 0 || idx === 3 ? Math.PI / 4 : -Math.PI / 4, 0]}
          >
            <boxGeometry args={[0.29, 0.018, 0.024]} />
            <meshStandardMaterial color="#404A47" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.03, 0.03, 0.04, 10]} />
            <meshStandardMaterial color="#D9A13B" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh
            ref={(el) => {
              rotorRefs.current[idx] = el;
            }}
            position={[0, 0.025, 0]}
          >
            <boxGeometry args={[0.24, 0.006, 0.024]} />
            <meshStandardMaterial color="#EFECE3" metalness={0.4} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* --------------------------------------------------------------------------
   4. RIS — Engineered Reconfigurable Intelligent Surface
   -------------------------------------------------------------------------- */
export function RisPanelModel({
  position,
  highlighted,
  dimmed,
  paused,
  onHover,
  onClick,
}: NodeVisualProps) {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const wave1Ref = useRef<THREE.Mesh>(null);
  const wave2Ref = useRef<THREE.Mesh>(null);
  const count = 64;

  useEffect(() => {
    if (!instancedRef.current) return;
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        dummy.position.set((c - 3.5) * 0.135, (r - 3.5) * 0.115, 0.04);
        dummy.updateMatrix();
        instancedRef.current.setMatrixAt(idx++, dummy.matrix);
      }
    }
    instancedRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();
    if (wave1Ref.current) {
      const p1 = (t * 0.52) % 1;
      wave1Ref.current.position.z = 0.12 + p1 * 0.85;
      wave1Ref.current.scale.setScalar(0.65 + p1 * 0.85);
      (wave1Ref.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - p1) * (highlighted ? 0.52 : 0.24);
    }
    if (wave2Ref.current) {
      const p2 = ((t * 0.52) + 0.5) % 1;
      wave2Ref.current.position.z = 0.12 + p2 * 0.85;
      wave2Ref.current.scale.setScalar(0.65 + p2 * 0.85);
      (wave2Ref.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - p2) * (highlighted ? 0.52 : 0.24);
    }
  });

  const op = dimmed ? 0.38 : 1;

  return (
    <group
      position={position}
      rotation={[0, 0.42, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(true);
      }}
      onPointerOut={() => onHover(false)}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <mesh position={[0, -0.95, 0]}>
        <boxGeometry args={[0.48, 0.14, 0.48]} />
        <meshStandardMaterial color="#8A8E88" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.62, -0.08]}>
        <cylinderGeometry args={[0.055, 0.08, 0.68, 12]} />
        <meshStandardMaterial color="#B8C2BA" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh position={[0, -0.35, -0.1]}>
        <boxGeometry args={[0.34, 0.24, 0.12]} />
        <meshStandardMaterial color="#C8CEC9" metalness={0.62} roughness={0.35} />
      </mesh>
      <mesh castShadow>
        <boxGeometry args={[1.28, 1.08, 0.055]} />
        <meshStandardMaterial color="#C4CDC8" metalness={0.86} roughness={0.24} transparent opacity={op} />
      </mesh>
      <mesh position={[0, 0, 0.015]}>
        <boxGeometry args={[1.18, 0.98, 0.04]} />
        <meshStandardMaterial color="#12382D" metalness={0.3} roughness={0.45} />
      </mesh>
      <instancedMesh ref={instancedRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.095, 0.08, 0.018]} />
        <meshStandardMaterial
          color={highlighted ? '#E5A952' : '#C99B4E'}
          metalness={0.88}
          roughness={0.22}
          emissive="#4A3A15"
          emissiveIntensity={highlighted ? 0.45 : 0.15}
        />
      </instancedMesh>
      <mesh ref={wave1Ref} position={[0, 0, 0.2]}>
        <ringGeometry args={[0.38, 0.41, 32]} />
        <meshBasicMaterial color="#B7DF8A" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={wave2Ref} position={[0, 0, 0.2]}>
        <ringGeometry args={[0.38, 0.41, 32]} />
        <meshBasicMaterial color="#E5A952" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   5. Unified Coastal Terrain + Truss Tower + Lathe Ground Dish (NO floating slab!)
   -------------------------------------------------------------------------- */
export function TerrestrialWorld({
  paused,
  towerHighlighted,
  gsHighlighted,
  dimmedTower,
  dimmedGs,
  onHoverNode,
  onSelectNode,
}: {
  paused: boolean;
  towerHighlighted: boolean;
  gsHighlighted: boolean;
  dimmedTower: boolean;
  dimmedGs: boolean;
  onHoverNode: (id: string | null) => void;
  onSelectNode: (id: string) => void;
}) {
  const wave1Ref = useRef<THREE.Mesh>(null);
  const wave2Ref = useRef<THREE.Mesh>(null);
  const vehicleRef = useRef<THREE.Group>(null);

  const dishGeo = useMemo(() => createParabolicDishGeometry(0.32, 0.12), []);

  // Continuous coastal peninsula sloping smoothly below sea level into the horizon
  const coastalGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(24, 14, 72, 36);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      // Peninsula on left/center (x < 2.4, z < 1.2) sloping smoothly down into seabed
      const landMaskX = 1 / (1 + Math.exp((x - 2.3) * 1.35));
      const landMaskZ = 1 / (1 + Math.exp((z - 1.15) * 1.6));
      const mask = landMaskX * landMaskZ;
      const undulation = Math.sin(x * 0.45) * 0.14 + Math.cos(z * 0.7) * 0.1;
      const y = -2.2 + mask * (2.3 + undulation);
      pos.setY(i, y);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();
    if (wave1Ref.current) {
      const p1 = (t * 0.45) % 1;
      wave1Ref.current.scale.setScalar(0.5 + p1 * 2.1);
      (wave1Ref.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - p1) * (towerHighlighted ? 0.65 : 0.28);
    }
    if (wave2Ref.current) {
      const p2 = ((t * 0.45) + 0.5) % 1;
      wave2Ref.current.scale.setScalar(0.5 + p2 * 2.1);
      (wave2Ref.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - p2) * (towerHighlighted ? 0.65 : 0.28);
    }
    if (vehicleRef.current) {
      vehicleRef.current.position.x = -5.8 + ((t * 0.48) % 7.2);
    }
  });

  const trees: Array<[number, number, number]> = [
    [-6.2, 0.08, -0.8],
    [-5.8, 0.1, -1.2],
    [-3.7, 0.12, -1.0],
    [-1.4, 0.08, -1.1],
    [1.0, 0.02, -1.1],
  ];

  return (
    <group position={[0, -1.55, -0.35]}>
      {/* Continuous Coastal Terrain — no rectangular slab edges */}
      <mesh geometry={coastalGeo} position={[-1.5, 0.0, -0.4]} receiveShadow>
        <meshStandardMaterial color="#234B3A" roughness={0.88} metalness={0.06} />
      </mesh>

      {/* Road Strip */}
      <mesh position={[-2.1, 0.06, 0.55]}>
        <boxGeometry args={[7.4, 0.03, 0.34]} />
        <meshStandardMaterial color="#38423F" roughness={0.8} />
      </mesh>
      <mesh ref={vehicleRef} position={[-3.5, 0.13, 0.55]}>
        <boxGeometry args={[0.3, 0.1, 0.16]} />
        <meshStandardMaterial color="#F3EFE4" metalness={0.35} roughness={0.3} />
        <mesh position={[0.02, 0.06, 0]}>
          <boxGeometry args={[0.16, 0.06, 0.14]} />
          <meshStandardMaterial color="#D9A13B" metalness={0.4} roughness={0.35} />
        </mesh>
      </mesh>

      {/* Trees */}
      {trees.map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.025, 0.03, 0.2, 6]} />
            <meshStandardMaterial color="#594738" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <coneGeometry args={[0.15, 0.34, 7]} />
            <meshStandardMaterial color="#2E6B50" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Ground Station Control Building */}
      <group position={[-4.2, 0.26, -0.35]}>
        <mesh castShadow>
          <boxGeometry args={[0.82, 0.4, 0.58]} />
          <meshStandardMaterial color="#D8D5CA" roughness={0.65} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[0.88, 0.04, 0.64]} />
          <meshStandardMaterial color="#46524E" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.04, 0.295]}>
          <boxGeometry args={[0.54, 0.12, 0.015]} />
          <meshStandardMaterial color="#1C3D42" metalness={0.6} roughness={0.15} />
        </mesh>
        <mesh position={[0.22, 0.29, 0]}>
          <boxGeometry args={[0.2, 0.1, 0.2]} />
          <meshStandardMaterial color="#9BA49E" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>

      {/* Campus / R&D Buildings */}
      {[
        { pos: [1.15, 0.32, -0.55] as [number, number, number], h: 0.64 },
        { pos: [1.62, 0.45, -0.75] as [number, number, number], h: 0.9 },
      ].map((b, i) => (
        <mesh key={i} position={b.pos} castShadow>
          <boxGeometry args={[0.38, b.h, 0.38]} />
          <meshStandardMaterial color="#2C423B" roughness={0.5} metalness={0.35} />
        </mesh>
      ))}

      {/* Core Lattice Truss Communication Tower (TWR-01) */}
      <group
        position={[0, 0.04, 0.25]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverNode('twr-1');
        }}
        onPointerOut={() => onHoverNode(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectNode('twr-1');
        }}
      >
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.56, 0.08, 0.56]} />
          <meshStandardMaterial color="#8E928C" roughness={0.85} />
        </mesh>
        {[
          [-0.14, -0.14],
          [0.14, -0.14],
          [-0.14, 0.14],
          [0.14, 0.14],
        ].map(([lx, lz], idx) => (
          <mesh
            key={idx}
            position={[lx * 0.65, 0.62, lz * 0.65]}
            rotation={[lz * 0.35, 0, -lx * 0.35]}
          >
            <cylinderGeometry args={[0.014, 0.022, 1.22, 6]} />
            <meshStandardMaterial
              color={towerHighlighted ? '#B7DF8A' : '#D5D2C8'}
              metalness={0.84}
              roughness={0.26}
              transparent
              opacity={dimmedTower ? 0.35 : 1}
            />
          </mesh>
        ))}
        <mesh position={[0, 1.04, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.04, 12]} />
          <meshStandardMaterial color="#B8C0BC" metalness={0.8} roughness={0.3} />
        </mesh>
        {[0, 2.1, 4.2].map((ang, i) => (
          <mesh
            key={i}
            position={[Math.cos(ang) * 0.14, 1.1, Math.sin(ang) * 0.14]}
            rotation={[0, -ang, 0]}
          >
            <boxGeometry args={[0.03, 0.18, 0.06]} />
            <meshStandardMaterial color="#EAE6DA" metalness={0.4} roughness={0.35} />
          </mesh>
        ))}
        <mesh position={[0, 1.26, 0]}>
          <sphereGeometry args={[0.048, 12, 12]} />
          <meshBasicMaterial color={towerHighlighted ? '#E5A952' : '#B7DF8A'} />
        </mesh>
        <mesh ref={wave1Ref} position={[0, 1.26, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.32, 0.36, 32]} />
          <meshBasicMaterial color="#B7DF8A" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={wave2Ref} position={[0, 1.26, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.32, 0.36, 32]} />
          <meshBasicMaterial color="#E5A952" transparent opacity={0.28} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Optical Ground Station Dish (GS-01 — LatheGeometry) */}
      <group
        position={[-5.1, 0.2, 0.72]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverNode('gs-1');
        }}
        onPointerOut={() => onHoverNode(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectNode('gs-1');
        }}
      >
        <mesh position={[0, -0.04, 0]}>
          <cylinderGeometry args={[0.11, 0.17, 0.28, 14]} />
          <meshStandardMaterial color="#A8B2AC" metalness={0.78} roughness={0.3} />
        </mesh>
        <group position={[0, 0.18, 0]} rotation={[Math.PI * 0.24, 0, -0.35]}>
          <mesh geometry={dishGeo}>
            <meshStandardMaterial
              color={gsHighlighted ? '#B7DF8A' : '#ECE9DF'}
              metalness={0.68}
              roughness={0.24}
              side={THREE.DoubleSide}
              transparent
              opacity={dimmedGs ? 0.35 : 1}
            />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.02, 0.032, 0.2, 8]} />
            <meshStandardMaterial color="#D9A13B" metalness={0.86} roughness={0.24} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* --------------------------------------------------------------------------
   6. Continuous Ocean & Subsea Environment (Lathe Hulls, Curved Trunk Cable)
   -------------------------------------------------------------------------- */
export function UnderwaterWorld({
  paused,
  shipHighlighted,
  subHighlighted,
  auvHighlighted,
  onHoverNode,
  onSelectNode,
}: {
  paused: boolean;
  shipHighlighted: boolean;
  subHighlighted: boolean;
  auvHighlighted: boolean;
  onHoverNode: (id: string | null) => void;
  onSelectNode: (id: string) => void;
}) {
  const auvRef = useRef<THREE.Group>(null);
  const acoustic1Ref = useRef<THREE.Mesh>(null);
  const acoustic2Ref = useRef<THREE.Mesh>(null);

  const oceanUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  const { subHullGeo, auvHullGeo, cableGeo, seabedGeo } = useMemo(() => {
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.6, -3.55, -0.2),
      new THREE.Vector3(-0.2, -3.52, 0.3),
      new THREE.Vector3(1.8, -3.62, 0.55),
      new THREE.Vector3(4.5, -3.58, 0.35),
      new THREE.Vector3(8.5, -3.65, 0.1),
    ]);
    const sb = new THREE.PlaneGeometry(36, 18, 56, 24);
    sb.rotateX(-Math.PI / 2);
    const pos = sb.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, Math.sin(x * 0.45) * 0.16 + Math.cos(z * 0.7) * 0.12);
    }
    sb.computeVertexNormals();

    return {
      subHullGeo: createSubHullGeometry(0.95, 0.18),
      auvHullGeo: createSubHullGeometry(0.72, 0.115),
      cableGeo: new THREE.TubeGeometry(cableCurve, 40, 0.024, 8, false),
      seabedGeo: sb,
    };
  }, []);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();
    oceanUniforms.uTime.value = t;
    if (auvRef.current) {
      auvRef.current.position.x = 2.9 + Math.sin(t * 0.4) * 0.45;
      auvRef.current.position.y = -3.15 + Math.cos(t * 0.75) * 0.06;
    }
    if (acoustic1Ref.current) {
      const p1 = (t * 0.46) % 1;
      acoustic1Ref.current.scale.setScalar(0.5 + p1 * 2.2);
      (acoustic1Ref.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - p1) * (subHighlighted ? 0.65 : 0.32);
    }
    if (acoustic2Ref.current) {
      const p2 = ((t * 0.46) + 0.5) % 1;
      acoustic2Ref.current.scale.setScalar(0.5 + p2 * 2.2);
      (acoustic2Ref.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - p2) * (subHighlighted ? 0.65 : 0.26);
    }
  });

  return (
    <group>
      {/* Continuous Horizon Ocean Plane — blends into fog, no floating rectangle */}
      <mesh position={[0, -1.86, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 26, 64, 32]} />
        <shaderMaterial
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
          uniforms={oceanUniforms}
          vertexShader={`
            uniform float uTime;
            varying float vElev;
            void main() {
              vec3 pos = position;
              float w1 = sin(pos.x * 1.3 + uTime * 1.2) * 0.045;
              float w2 = cos(pos.y * 1.9 + uTime * 0.9) * 0.032;
              pos.z += w1 + w2;
              vElev = w1 + w2;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
          `}
          fragmentShader={`
            varying float vElev;
            void main() {
              vec3 deep = vec3(0.05, 0.21, 0.22);
              vec3 crest = vec3(0.22, 0.52, 0.45);
              vec3 col = mix(deep, crest, smoothstep(-0.07, 0.07, vElev));
              gl_FragColor = vec4(col, 0.42);
            }
          `}
        />
      </mesh>

      {/* Continuous Seabed Terrain */}
      <mesh geometry={seabedGeo} position={[0, -3.72, 0]}>
        <meshStandardMaterial color="#0B2222" roughness={0.92} metalness={0.05} />
      </mesh>

      {/* Curved Subsea Trunk Cable */}
      <mesh geometry={cableGeo}>
        <meshStandardMaterial color="#D9A13B" metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Surface Acoustic Gateway Ship (SHIP-01) */}
      <group
        position={[4.2, -1.82, 0.5]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverNode('ship-1');
        }}
        onPointerOut={() => onHoverNode(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectNode('ship-1');
        }}
      >
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.16, 0.34]} />
          <meshStandardMaterial
            color={shipHighlighted ? '#E5A952' : '#2E6254'}
            metalness={0.48}
            roughness={0.35}
          />
        </mesh>
        <mesh position={[-0.1, 0.15, 0]}>
          <boxGeometry args={[0.36, 0.14, 0.22]} />
          <meshStandardMaterial color="#EFECE3" roughness={0.35} />
        </mesh>
        <mesh position={[0.2, 0.18, 0]}>
          <cylinderGeometry args={[0.015, 0.02, 0.24, 8]} />
          <meshStandardMaterial color="#B7DF8A" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>

      {/* Subsea Sensor Hub (SUB-01 — Lathe Hydrodynamic Hull + Tripod Skid) */}
      <group
        position={[-0.2, -3.25, 0.3]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverNode('sub-1');
        }}
        onPointerOut={() => onHoverNode(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectNode('sub-1');
        }}
      >
        <mesh position={[0, -0.24, 0]}>
          <boxGeometry args={[0.72, 0.08, 0.48]} />
          <meshStandardMaterial color="#42504D" roughness={0.75} metalness={0.35} />
        </mesh>
        <mesh geometry={subHullGeo}>
          <meshStandardMaterial
            color={subHighlighted ? '#B7DF8A' : '#316E63'}
            metalness={0.68}
            roughness={0.26}
          />
        </mesh>
        {/* Conning Tower & Acoustic Transducer */}
        <mesh position={[0.05, 0.18, 0]}>
          <boxGeometry args={[0.2, 0.16, 0.08]} />
          <meshStandardMaterial color="#EAE6DA" metalness={0.45} roughness={0.35} />
        </mesh>
        <mesh position={[0.05, 0.28, 0]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color="#B7DF8A" />
        </mesh>
        <mesh ref={acoustic1Ref} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.36, 0.4, 32]} />
          <meshBasicMaterial color="#B7DF8A" transparent opacity={0.32} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={acoustic2Ref} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.36, 0.4, 32]} />
          <meshBasicMaterial color="#7BC5B8" transparent opacity={0.26} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Autonomous Underwater Vehicle (AUV-01 — Lathe Torpedo Hull + Dive Planes) */}
      <group
        ref={auvRef}
        position={[2.9, -3.15, 0.6]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverNode('auv-1');
        }}
        onPointerOut={() => onHoverNode(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectNode('auv-1');
        }}
      >
        <mesh geometry={auvHullGeo}>
          <meshStandardMaterial
            color={auvHighlighted ? '#E5A952' : '#D9A13B'}
            metalness={0.62}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[-0.28, 0, 0]}>
          <boxGeometry args={[0.1, 0.24, 0.02]} />
          <meshStandardMaterial color="#273230" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[-0.28, 0, 0]}>
          <boxGeometry args={[0.1, 0.02, 0.24]} />
          <meshStandardMaterial color="#273230" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0.34, 0, 0]}>
          <sphereGeometry args={[0.032, 10, 10]} />
          <meshBasicMaterial color="#F3EFE4" />
        </mesh>
      </group>
    </group>
  );
}
