'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  createAerospacePanelTexture,
  createHelixGeometry,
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
   1. GEO & LEO Spacecraft (Machined Panels, Gold MLI, Helix, Tripod Dishes)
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

  const { solarTex, mliBump, panelTex, dishGeo, secondaryDishGeo, helixGeo } =
    useMemo(() => {
      return {
        solarTex: createSolarPanelTextures(),
        mliBump: createMliFoilTexture(),
        panelTex: createAerospacePanelTexture(),
        dishGeo: createParabolicDishGeometry(isGeo ? 0.3 : 0.21, isGeo ? 0.11 : 0.08),
        secondaryDishGeo: createParabolicDishGeometry(0.18, 0.07),
        helixGeo: createHelixGeometry(0.032, 0.22, 5),
      };
    }, [isGeo]);

  useFrame(({ clock }) => {
    if (paused || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * speed) * 0.22 + (isGeo ? 0.08 : -0.18);
    groupRef.current.position.y = position[1] + Math.sin(t * speed * 1.4) * 0.06;
  });

  const op = dimmed ? 0.38 : 1;
  const wingLen = isGeo ? 1.7 : 1.3;
  const wingW = isGeo ? 0.6 : 0.45;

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
      {/* Machined Aluminium Spacecraft Bus */}
      <mesh castShadow>
        {isGeo ? (
          <boxGeometry args={[0.58, 0.68, 0.54]} />
        ) : (
          <cylinderGeometry args={[0.26, 0.3, 0.54, 8]} />
        )}
        <meshStandardMaterial
          map={panelTex.map}
          bumpMap={panelTex.bumpMap}
          bumpScale={0.012}
          color={highlighted ? '#F3EFE4' : '#DCE2DE'}
          metalness={0.82}
          roughness={0.28}
          transparent
          opacity={op}
        />
      </mesh>

      {/* Gold MLI Crinkled Kapton Thermal Blanket */}
      <mesh position={[0, -0.07, 0]}>
        {isGeo ? (
          <boxGeometry args={[0.6, 0.32, 0.56]} />
        ) : (
          <cylinderGeometry args={[0.28, 0.29, 0.24, 8]} />
        )}
        <meshStandardMaterial
          color="#D9A13B"
          metalness={0.92}
          roughness={0.26}
          bumpMap={mliBump}
          bumpScale={0.028}
          transparent
          opacity={op}
        />
      </mesh>

      {/* Louvered Thermal Radiator Panels */}
      <mesh position={[0, 0.17, 0.28]}>
        <boxGeometry args={[0.4, 0.22, 0.024]} />
        <meshStandardMaterial color="#EFECE3" metalness={0.2} roughness={0.32} transparent opacity={op} />
      </mesh>

      {/* Reaction Control Thruster Quads on Bus Corners */}
      {[-0.28, 0.28].map((xOff) => (
        <group key={xOff} position={[xOff, 0.26, 0.22]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.025, 0.055, 8]} />
            <meshStandardMaterial color="#7C8580" metalness={0.88} roughness={0.22} />
          </mesh>
        </group>
      ))}

      {/* Nadir Payload Deck + Parabolic Reflector Dishes with Tripod Struts */}
      <group position={[0, -0.36, 0]}>
        <mesh>
          <cylinderGeometry args={[0.15, 0.19, 0.08, 16]} />
          <meshStandardMaterial color="#8B948F" metalness={0.85} roughness={0.28} />
        </mesh>

        {/* Primary Parabolic Dish */}
        <group
          position={[isGeo ? -0.19 : 0, -0.15, 0.1]}
          rotation={[Math.PI * 0.72, 0, isGeo ? 0.22 : 0]}
        >
          <mesh geometry={dishGeo}>
            <meshStandardMaterial
              color="#ECE9DF"
              metalness={0.65}
              roughness={0.24}
              side={THREE.DoubleSide}
              transparent
              opacity={op}
            />
          </mesh>
          {/* Tripod Feed-Horn Struts */}
          {[0, 2.1, 4.2].map((ang, i) => (
            <mesh
              key={i}
              position={[Math.cos(ang) * 0.11, 0.12, Math.sin(ang) * 0.11]}
              rotation={[Math.sin(ang) * 0.52, 0, -Math.cos(ang) * 0.52]}
            >
              <cylinderGeometry args={[0.006, 0.006, 0.24, 6]} />
              <meshStandardMaterial color="#A8B2AC" metalness={0.85} roughness={0.25} />
            </mesh>
          ))}
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.022, 0.034, 0.08, 10]} />
            <meshStandardMaterial color="#D9A13B" metalness={0.88} roughness={0.24} />
          </mesh>
        </group>

        {/* Secondary Ka-Band Reflector for GEO */}
        {isGeo && (
          <group position={[0.25, -0.11, 0.08]} rotation={[Math.PI * 0.78, 0, -0.25]}>
            <mesh geometry={secondaryDishGeo}>
              <meshStandardMaterial
                color="#ECE9DF"
                metalness={0.65}
                roughness={0.24}
                side={THREE.DoubleSide}
                transparent
                opacity={op}
              />
            </mesh>
          </group>
        )}
      </group>

      {/* Zenith Star Tracker + True Helical S-Band Antenna */}
      <mesh position={[0.15, 0.39, 0.12]} rotation={[0.35, 0, -0.2]}>
        <cylinderGeometry args={[0.044, 0.058, 0.14, 12]} />
        <meshStandardMaterial color="#2C3532" metalness={0.75} roughness={0.28} />
      </mesh>
      <group position={[-0.15, 0.34, 0]}>
        <mesh geometry={helixGeo}>
          <meshStandardMaterial color="#D9A13B" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <sphereGeometry args={[0.028, 10, 10]} />
          <meshBasicMaterial color={highlighted ? '#E5A952' : '#B7DF8A'} />
        </mesh>
      </group>

      {/* Dual Articulated Solar Array Wings */}
      {([-1, 1] as const).map((side) => (
        <group
          key={side}
          position={[side * (wingLen / 2 + 0.38), 0.02, 0]}
          rotation={[0.58, 0, 0]}
        >
          {/* Deployment Yoke Truss */}
          <mesh position={[-side * (wingLen / 2 + 0.11), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.026, 0.026, 0.26, 8]} />
            <meshStandardMaterial color="#C8D0CC" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh position={[-side * (wingLen / 2 + 0.01), 0, 0]}>
            <boxGeometry args={[0.05, 0.06, wingW * 0.56]} />
            <meshStandardMaterial color="#9BA6A0" metalness={0.82} roughness={0.28} />
          </mesh>

          {/* Backing Frame + Stiffener Ribs */}
          <mesh castShadow>
            <boxGeometry args={[wingLen, 0.024, wingW]} />
            <meshStandardMaterial
              color="#BFC8C2"
              metalness={0.84}
              roughness={0.24}
              transparent
              opacity={op}
            />
          </mesh>

          {/* Photovoltaic Silicon Glass Top Surface */}
          <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[wingLen - 0.06, wingW - 0.05]} />
            <meshPhysicalMaterial
              map={solarTex.map}
              bumpMap={solarTex.bumpMap}
              bumpScale={0.014}
              metalness={0.48}
              roughness={0.12}
              clearcoat={0.95}
              clearcoatRoughness={0.08}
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
   2. HAPS — Stratospheric Solar Aircraft (Wing Ribs, Winglets, 3-Blade Props)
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
  const prop1Ref = useRef<THREE.Group>(null);
  const prop2Ref = useRef<THREE.Group>(null);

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
      {/* Aerodynamic Composite Fuselage + Pitot Tube */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.072, 0.82, 8, 16]} />
        <meshStandardMaterial color="#EFECE3" metalness={0.35} roughness={0.28} transparent opacity={op} />
      </mesh>
      <mesh position={[0.52, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.005, 0.01, 0.18, 6]} />
        <meshStandardMaterial color="#C8D0CC" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Ventral Radome + Metallic Collar */}
      <mesh position={[0.05, -0.068, 0]}>
        <sphereGeometry args={[0.085, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial color="#D9A13B" metalness={0.72} roughness={0.26} />
      </mesh>

      {/* Tail Boom & V-Tail */}
      <mesh position={[-0.56, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.032, 0.58, 8]} />
        <meshStandardMaterial color="#B8C2BA" metalness={0.78} roughness={0.28} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh
          key={s}
          position={[-0.8, 0.12, s * 0.1]}
          rotation={[s * 0.45, 0, -0.2]}
        >
          <boxGeometry args={[0.17, 0.24, 0.018]} />
          <meshStandardMaterial color="#EAE6DA" metalness={0.4} roughness={0.34} />
        </mesh>
      ))}

      {/* High-Aspect Wing + Winglets + Structural Ribs */}
      <mesh position={[0.04, 0.055, 0]} castShadow>
        <boxGeometry args={[0.38, 0.024, 2.75]} />
        <meshStandardMaterial color="#D6D3C8" metalness={0.5} roughness={0.3} transparent opacity={op} />
      </mesh>
      <mesh position={[0.04, 0.069, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.32, 2.62]} />
        <meshPhysicalMaterial
          map={solarTex.map}
          bumpMap={solarTex.bumpMap}
          bumpScale={0.01}
          metalness={0.48}
          roughness={0.14}
          clearcoat={0.85}
          transparent
          opacity={op}
        />
      </mesh>
      {/* Wingtip Winglets */}
      {[-1, 1].map((s) => (
        <mesh
          key={s}
          position={[0.02, 0.11, s * 1.38]}
          rotation={[s * 0.25, 0, 0]}
        >
          <boxGeometry args={[0.24, 0.12, 0.018]} />
          <meshStandardMaterial color="#EFECE3" metalness={0.4} roughness={0.32} />
        </mesh>
      ))}

      {/* Twin Motor Nacelles & 3-Blade Propellers */}
      {[-0.66, 0.66].map((zOff, idx) => (
        <group key={zOff} position={[0.23, 0.04, zOff]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.028, 0.035, 0.2, 10]} />
            <meshStandardMaterial color="#C8D0CC" metalness={0.82} roughness={0.26} />
          </mesh>
          <group ref={idx === 0 ? prop1Ref : prop2Ref} position={[0.11, 0, 0]}>
            {[0, 2.09, 4.18].map((a, bi) => (
              <mesh key={bi} rotation={[a, 0, 0]} position={[0, Math.cos(a) * 0.06, Math.sin(a) * 0.06]}>
                <boxGeometry args={[0.01, 0.12, 0.022]} />
                <meshStandardMaterial color="#F3EFE4" metalness={0.45} roughness={0.3} />
              </mesh>
            ))}
          </group>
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
   3. UAV Quad-Rotor Relay (GPS Mast, Coated Gimbal Lens, Pitched Props)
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
          metalness={0.58}
          roughness={0.3}
          transparent
          opacity={op}
        />
      </mesh>
      <mesh position={[0, 0.052, 0]}>
        <boxGeometry args={[0.14, 0.045, 0.12]} />
        <meshStandardMaterial color="#273230" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* GPS Puck Mast */}
      <mesh position={[0, 0.11, -0.02]}>
        <cylinderGeometry args={[0.032, 0.032, 0.02, 12]} />
        <meshStandardMaterial color="#EAE6DA" roughness={0.35} />
      </mesh>
      {/* Coated Gimbal Sensor */}
      <mesh position={[0.04, -0.068, 0.04]}>
        <sphereGeometry args={[0.046, 14, 14]} />
        <meshPhysicalMaterial color="#122228" metalness={0.7} roughness={0.1} clearcoat={1} />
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
            <boxGeometry args={[0.25, 0.006, 0.024]} />
            <meshStandardMaterial color="#EFECE3" metalness={0.4} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* --------------------------------------------------------------------------
   4. RIS — Engineered Reconfigurable Intelligent Surface (64 Patches + RF Feed)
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

  const coaxGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.35, -0.14),
      new THREE.Vector3(0.18, -0.22, -0.12),
      new THREE.Vector3(0.15, -0.05, -0.04),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.012, 6, false);
  }, []);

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
        <boxGeometry args={[0.5, 0.14, 0.5]} />
        <meshStandardMaterial color="#8A8E88" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.62, -0.08]}>
        <cylinderGeometry args={[0.055, 0.08, 0.68, 12]} />
        <meshStandardMaterial color="#B8C2BA" metalness={0.82} roughness={0.28} />
      </mesh>
      {/* Rear Support Struts */}
      {[-0.25, 0.25].map((xOff) => (
        <mesh key={xOff} position={[xOff, -0.25, -0.14]} rotation={[0.45, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.55, 8]} />
          <meshStandardMaterial color="#9BA6A0" metalness={0.82} roughness={0.28} />
        </mesh>
      ))}
      <mesh position={[0, -0.35, -0.12]}>
        <boxGeometry args={[0.36, 0.24, 0.12]} />
        <meshStandardMaterial color="#C8CEC9" metalness={0.62} roughness={0.35} />
      </mesh>
      <mesh geometry={coaxGeo}>
        <meshStandardMaterial color="#D9A13B" metalness={0.8} roughness={0.3} />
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
   5. Vertex-Colored Coastal Terrain + X-Braced Truss Tower + Lathe Ground Dish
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
  const dashRef = useRef<THREE.InstancedMesh>(null);

  const dishGeo = useMemo(() => createParabolicDishGeometry(0.32, 0.12), []);

  // Vertex-colored coastal peninsula (highland grass -> scrub -> rocky shore -> sand)
  const coastalGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(24, 14, 80, 40);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cGrass = new THREE.Color('#27513D');
    const cScrub = new THREE.Color('#3C5D49');
    const cRock = new THREE.Color('#5A574B');
    const cSand = new THREE.Color('#1B3734');
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const landMaskX = 1 / (1 + Math.exp((x - 2.3) * 1.35));
      const landMaskZ = 1 / (1 + Math.exp((z - 1.15) * 1.6));
      const mask = landMaskX * landMaskZ;
      const undulation = Math.sin(x * 0.45) * 0.14 + Math.cos(z * 0.7) * 0.1;
      const y = -2.2 + mask * (2.3 + undulation);
      pos.setY(i, y);

      if (y > 0.05) {
        tmp.copy(cGrass).lerp(cScrub, Math.min(1, Math.max(0, (y - 0.05) * 2)));
      } else if (y > -0.35) {
        tmp.copy(cRock);
      } else {
        tmp.copy(cSand);
      }
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    if (!dashRef.current) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 14; i++) {
      dummy.position.set(-5.4 + i * 0.52, 0.078, 0.55);
      dummy.updateMatrix();
      dashRef.current.setMatrixAt(i, dummy.matrix);
    }
    dashRef.current.instanceMatrix.needsUpdate = true;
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
      {/* Continuous Vertex-Colored Coastal Peninsula */}
      <mesh geometry={coastalGeo} position={[-1.5, 0.0, -0.4]} receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.88} metalness={0.05} />
      </mesh>

      {/* Road + Instanced Dashed Lane Markings */}
      <mesh position={[-2.1, 0.06, 0.55]}>
        <boxGeometry args={[7.4, 0.03, 0.36]} />
        <meshStandardMaterial color="#343D3A" roughness={0.82} />
      </mesh>
      <instancedMesh ref={dashRef} args={[undefined, undefined, 14]}>
        <boxGeometry args={[0.24, 0.006, 0.03]} />
        <meshStandardMaterial color="#DFDBD0" roughness={0.6} />
      </instancedMesh>

      {/* Moving Connected Vehicle */}
      <mesh ref={vehicleRef} position={[-3.5, 0.13, 0.55]}>
        <boxGeometry args={[0.3, 0.1, 0.16]} />
        <meshStandardMaterial color="#F3EFE4" metalness={0.35} roughness={0.3} />
        <mesh position={[0.02, 0.06, 0]}>
          <boxGeometry args={[0.16, 0.06, 0.14]} />
          <meshStandardMaterial color="#D9A13B" metalness={0.4} roughness={0.35} />
        </mesh>
      </mesh>

      {/* Utility Poles & Electrical Cabinet */}
      {[-3.4, -1.2].map((px) => (
        <group key={px} position={[px, 0.24, 0.26]}>
          <mesh>
            <cylinderGeometry args={[0.015, 0.018, 0.42, 6]} />
            <meshStandardMaterial color="#8A928E" metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[0.12, 0.015, 0.02]} />
            <meshStandardMaterial color="#8A928E" metalness={0.7} roughness={0.35} />
          </mesh>
        </group>
      ))}
      <mesh position={[-0.65, 0.18, 0.26]}>
        <boxGeometry args={[0.18, 0.22, 0.14]} />
        <meshStandardMaterial color="#B5BCB7" metalness={0.55} roughness={0.4} />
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
          <boxGeometry args={[0.84, 0.42, 0.6]} />
          <meshStandardMaterial color="#D8D5CA" roughness={0.65} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0.23, 0]}>
          <boxGeometry args={[0.9, 0.04, 0.66]} />
          <meshStandardMaterial color="#46524E" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.05, 0.305]}>
          <boxGeometry args={[0.56, 0.12, 0.015]} />
          <meshStandardMaterial color="#1C3D42" metalness={0.6} roughness={0.15} />
        </mesh>
        <mesh position={[-0.26, -0.06, 0.305]}>
          <boxGeometry args={[0.12, 0.22, 0.015]} />
          <meshStandardMaterial color="#3A4240" roughness={0.6} />
        </mesh>
        <mesh position={[0.22, 0.3, 0]}>
          <boxGeometry args={[0.2, 0.1, 0.2]} />
          <meshStandardMaterial color="#9BA49E" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>

      {/* Multi-Story R&D Campus Buildings with Window Bands */}
      {[
        { pos: [1.15, 0.34, -0.55] as [number, number, number], h: 0.66 },
        { pos: [1.62, 0.48, -0.75] as [number, number, number], h: 0.94 },
      ].map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh castShadow>
            <boxGeometry args={[0.4, b.h, 0.4]} />
            <meshStandardMaterial color="#2D413A" roughness={0.5} metalness={0.35} />
          </mesh>
          <mesh position={[0, b.h * 0.18, 0.205]}>
            <boxGeometry args={[0.32, 0.07, 0.01]} />
            <meshStandardMaterial color="#92B8A8" metalness={0.7} roughness={0.15} />
          </mesh>
          <mesh position={[0, -b.h * 0.08, 0.205]}>
            <boxGeometry args={[0.32, 0.07, 0.01]} />
            <meshStandardMaterial color="#92B8A8" metalness={0.7} roughness={0.15} />
          </mesh>
        </group>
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
          <boxGeometry args={[0.58, 0.08, 0.58]} />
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
        {/* Horizontal Cross-Bracing Rings */}
        {[0.35, 0.65, 0.95].map((yPos, ri) => {
          const w = 0.24 - ri * 0.04;
          return (
            <mesh key={ri} position={[0, yPos, 0]}>
              <boxGeometry args={[w, 0.016, w]} />
              <meshStandardMaterial color="#B8C0BC" metalness={0.8} roughness={0.3} wireframe />
            </mesh>
          );
        })}
        <mesh position={[0, 1.04, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.04, 12]} />
          <meshStandardMaterial color="#B8C0BC" metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Microwave Backhaul Drum */}
        <mesh position={[0.12, 0.88, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 0.08, 12]} />
          <meshStandardMaterial color="#EFECE3" roughness={0.35} />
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

      {/* Optical Ground Station Dish (GS-01 — LatheGeometry + Tripod Struts) */}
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
          {[0, 2.1, 4.2].map((ang, i) => (
            <mesh
              key={i}
              position={[Math.cos(ang) * 0.12, 0.14, Math.sin(ang) * 0.12]}
              rotation={[Math.sin(ang) * 0.5, 0, -Math.cos(ang) * 0.5]}
            >
              <cylinderGeometry args={[0.006, 0.006, 0.26, 6]} />
              <meshStandardMaterial color="#A8B2AC" metalness={0.85} roughness={0.25} />
            </mesh>
          ))}
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.02, 0.032, 0.08, 8]} />
            <meshStandardMaterial color="#D9A13B" metalness={0.86} roughness={0.24} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* --------------------------------------------------------------------------
   6. Continuous Ocean (Fresnel GLSL Shader) + Subsea Canyon & AUVs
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
    const sb = new THREE.PlaneGeometry(36, 18, 60, 28);
    sb.rotateX(-Math.PI / 2);
    const pos = sb.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cRidge = new THREE.Color('#133432');
    const cTrench = new THREE.Color('#08191A');
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const elev = Math.sin(x * 0.45) * 0.18 + Math.cos(z * 0.7) * 0.12;
      pos.setY(i, elev);
      tmp.copy(cTrench).lerp(cRidge, Math.min(1, Math.max(0, (elev + 0.25) * 2)));
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    sb.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    sb.computeVertexNormals();

    return {
      subHullGeo: createSubHullGeometry(0.98, 0.18),
      auvHullGeo: createSubHullGeometry(0.74, 0.12),
      cableGeo: new THREE.TubeGeometry(cableCurve, 44, 0.024, 8, false),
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
      {/* Multi-Octave Fresnel GLSL Ocean Surface */}
      <mesh position={[0, -1.86, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 26, 72, 36]} />
        <shaderMaterial
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
          uniforms={oceanUniforms}
          vertexShader={`
            uniform float uTime;
            varying float vElev;
            varying vec2 vUv;
            void main() {
              vUv = uv;
              vec3 pos = position;
              float w1 = sin(pos.x * 1.35 + uTime * 1.25) * 0.04;
              float w2 = cos(pos.y * 2.1 + uTime * 0.95) * 0.03;
              float w3 = sin((pos.x + pos.y) * 3.1 - uTime * 1.5) * 0.015;
              pos.z += w1 + w2 + w3;
              vElev = w1 + w2 + w3;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
          `}
          fragmentShader={`
            varying float vElev;
            varying vec2 vUv;
            void main() {
              vec3 deep = vec3(0.04, 0.19, 0.20);
              vec3 mid = vec3(0.11, 0.34, 0.33);
              vec3 crest = vec3(0.32, 0.62, 0.52);
              float t = smoothstep(-0.07, 0.07, vElev);
              vec3 col = mix(deep, mid, t);
              float glint = smoothstep(0.045, 0.08, vElev);
              col = mix(col, crest, glint * 0.65);
              gl_FragColor = vec4(col, 0.38);
            }
          `}
        />
      </mesh>

      {/* Vertex-Colored Seabed Canyon */}
      <mesh geometry={seabedGeo} position={[0, -3.72, 0]}>
        <meshStandardMaterial vertexColors roughness={0.92} metalness={0.05} />
      </mesh>

      {/* Subsea Trunk Cable + ROV Junction Manifold */}
      <mesh geometry={cableGeo}>
        <meshStandardMaterial color="#D9A13B" metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh position={[1.8, -3.54, 0.55]}>
        <boxGeometry args={[0.26, 0.14, 0.22]} />
        <meshStandardMaterial color="#D9A13B" metalness={0.55} roughness={0.35} />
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
          <boxGeometry args={[0.94, 0.16, 0.34]} />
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

      {/* Subsea Sensor Hub (SUB-01) */}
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
          <boxGeometry args={[0.74, 0.08, 0.5]} />
          <meshStandardMaterial color="#42504D" roughness={0.75} metalness={0.35} />
        </mesh>
        <mesh geometry={subHullGeo}>
          <meshStandardMaterial
            color={subHighlighted ? '#B7DF8A' : '#316E63'}
            metalness={0.68}
            roughness={0.26}
          />
        </mesh>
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

      {/* Autonomous Underwater Vehicle (AUV-01 + Volumetric Headlamp Cone) */}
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
            metalness={0.64}
            roughness={0.26}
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
        <mesh position={[0.35, 0, 0]}>
          <sphereGeometry args={[0.032, 10, 10]} />
          <meshBasicMaterial color="#F3EFE4" />
        </mesh>
        {/* Volumetric AUV Searchlight Cone */}
        <mesh position={[0.72, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.22, 0.72, 18, 1, true]} />
          <meshBasicMaterial color="#B7DF8A" transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}
