'use client';

import { Environment, Html, Lightformer, Line, OrbitControls } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  CAMERA_PRESETS,
  LayerId,
  NETWORK_NODES,
  NetworkNode,
} from './ecosystemData';
import { NetworkLinks3D } from './NetworkLinks3D';
import {
  HapsModel,
  RisPanelModel,
  SatelliteModel,
  TerrestrialWorld,
  UavModel,
  UnderwaterWorld,
} from './NetworkModels';

interface SceneProps {
  activeLayer: LayerId;
  hoveredNodeId: string | null;
  selectedNodeId: string | null;
  showLinks: boolean;
  paused: boolean;
  zoomDelta: number;
  resetSignal: number;
  onHoverNode: (id: string | null) => void;
  onSelectNode: (id: string) => void;
}

function OrbitalStarfield() {
  const positions = useMemo(() => {
    const arr = new Float32Array(110 * 3);
    for (let i = 0; i < 110; i++) {
      arr[i * 3] = ((i * 73) % 32) - 16;
      arr[i * 3 + 1] = 2.2 + ((i * 41) % 10);
      arr[i * 3 + 2] = -14 - ((i * 19) % 8);
    }
    return arr;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#F3EFE4"
        size={0.05}
        transparent
        opacity={0.35}
        sizeAttenuation
      />
    </points>
  );
}

function OrbitalArcs() {
  const geoPoints = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push([Math.cos(a) * 6.8, 5.1 + Math.sin(a) * 0.45, Math.sin(a) * 2.2 - 1.2]);
    }
    return pts;
  }, []);

  const leoPoints = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push([Math.cos(a) * 5.2, 3.45 + Math.sin(a) * 0.65, Math.sin(a) * 1.4]);
    }
    return pts;
  }, []);

  return (
    <group>
      <Line
        points={geoPoints}
        color="#F3EFE4"
        lineWidth={0.8}
        transparent
        opacity={0.14}
        dashed
        dashSize={0.25}
        gapSize={0.2}
      />
      <Line
        points={leoPoints}
        color="#B7DF8A"
        lineWidth={0.9}
        transparent
        opacity={0.2}
      />
    </group>
  );
}

function CameraRig({
  activeLayer,
  zoomDelta,
  resetSignal,
}: {
  activeLayer: LayerId;
  zoomDelta: number;
  resetSignal: number;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const prevZoomRef = useRef(0);

  useEffect(() => {
    const preset = CAMERA_PRESETS[activeLayer];
    gsap.to(camera.position, {
      x: preset.position[0],
      y: preset.position[1],
      z: preset.position[2],
      duration: 1.15,
      ease: 'power3.out',
    });
    if (controlsRef.current) {
      gsap.to(controlsRef.current.target, {
        x: preset.target[0],
        y: preset.target[1],
        z: preset.target[2],
        duration: 1.15,
        ease: 'power3.out',
      });
    }
  }, [activeLayer, resetSignal, camera]);

  useEffect(() => {
    if (zoomDelta === prevZoomRef.current) return;
    const diff = zoomDelta - prevZoomRef.current;
    prevZoomRef.current = zoomDelta;
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const targetPos = camera.position.clone().addScaledVector(dir, diff * 1.8);
    gsap.to(camera.position, {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z,
      duration: 0.45,
      ease: 'power2.out',
    });
  }, [zoomDelta, camera]);

  useFrame(({ pointer }) => {
    if (!controlsRef.current) return;
    controlsRef.current.update();
    // Subtle cursor parallax offset on camera look
    camera.position.x += (pointer.x * 0.25 - 0) * 0.006;
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableZoom={false}
      enablePan={false}
      minPolarAngle={Math.PI * 0.22}
      maxPolarAngle={Math.PI * 0.68}
      minAzimuthAngle={-Math.PI * 0.35}
      maxAzimuthAngle={Math.PI * 0.35}
      rotateSpeed={0.55}
      dampingFactor={0.07}
      enableDamping
    />
  );
}

function SceneContent(props: SceneProps) {
  const {
    activeLayer,
    hoveredNodeId,
    selectedNodeId,
    showLinks,
    paused,
    zoomDelta,
    resetSignal,
    onHoverNode,
    onSelectNode,
  } = props;

  const focusedNodeId = hoveredNodeId ?? selectedNodeId;
  const focusedLayer = activeLayer === 'all' ? null : activeLayer;

  const isHighlighted = (node: NetworkNode) =>
    focusedNodeId === node.id ||
    (focusedLayer !== null && node.layer === focusedLayer);

  const isDimmed = (node: NetworkNode) =>
    (focusedNodeId !== null && focusedNodeId !== node.id) ||
    (focusedNodeId === null &&
      focusedLayer !== null &&
      node.layer !== focusedLayer);

  const nodeMap = useMemo(
    () => Object.fromEntries(NETWORK_NODES.map((n) => [n.id, n])),
    []
  );

  return (
    <>
      <color attach="background" args={['#09201B']} />
      <fog attach="fog" args={['#09201B', 14, 27]} />

      {/* Procedural Offline Studio Environment for Realistic Metallic & Glass Reflections */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#F3EFE4"
          scale={[10, 4, 1]}
          position={[0, 8, 6]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#B7DF8A"
          scale={[8, 3, 1]}
          position={[-8, 3, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#7BC5B8"
          scale={[8, 3, 1]}
          position={[8, -2, 4]}
          target={[0, 0, 0]}
        />
      </Environment>

      <hemisphereLight args={['#D8E8DA', '#0A221F', 0.9]} />
      <directionalLight
        position={[9, 13, 9]}
        intensity={2.2}
        color="#F8F4EA"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-9, 5, -5]} intensity={1.0} color="#8CC7AE" />
      <pointLight position={[0, 2.5, 5]} intensity={1.1} color="#B7DF8A" distance={18} />

      <CameraRig
        activeLayer={activeLayer}
        zoomDelta={zoomDelta}
        resetSignal={resetSignal}
      />

      <OrbitalStarfield />
      <OrbitalArcs />

      <NetworkLinks3D
        visible={showLinks}
        focusedLayer={activeLayer}
        hoveredNodeId={focusedNodeId}
        paused={paused}
      />

      {/* GEO & LEO Satellites */}
      <SatelliteModel
        variant="geo"
        speed={0.18}
        position={nodeMap['geo-1'].position}
        highlighted={isHighlighted(nodeMap['geo-1'])}
        dimmed={isDimmed(nodeMap['geo-1'])}
        paused={paused}
        onHover={(h) => onHoverNode(h ? 'geo-1' : null)}
        onClick={() => onSelectNode('geo-1')}
      />
      <SatelliteModel
        variant="leo"
        speed={0.32}
        position={nodeMap['leo-1'].position}
        highlighted={isHighlighted(nodeMap['leo-1'])}
        dimmed={isDimmed(nodeMap['leo-1'])}
        paused={paused}
        onHover={(h) => onHoverNode(h ? 'leo-1' : null)}
        onClick={() => onSelectNode('leo-1')}
      />
      <SatelliteModel
        variant="leo"
        speed={0.28}
        position={nodeMap['leo-2'].position}
        highlighted={isHighlighted(nodeMap['leo-2'])}
        dimmed={isDimmed(nodeMap['leo-2'])}
        paused={paused}
        onHover={(h) => onHoverNode(h ? 'leo-2' : null)}
        onClick={() => onSelectNode('leo-2')}
      />

      {/* HAPS & UAVs */}
      <HapsModel
        position={nodeMap['haps-1'].position}
        highlighted={isHighlighted(nodeMap['haps-1'])}
        dimmed={isDimmed(nodeMap['haps-1'])}
        paused={paused}
        onHover={(h) => onHoverNode(h ? 'haps-1' : null)}
        onClick={() => onSelectNode('haps-1')}
      />
      <UavModel
        position={nodeMap['uav-1'].position}
        phase={0}
        highlighted={isHighlighted(nodeMap['uav-1'])}
        dimmed={isDimmed(nodeMap['uav-1'])}
        paused={paused}
        onHover={(h) => onHoverNode(h ? 'uav-1' : null)}
        onClick={() => onSelectNode('uav-1')}
      />
      <UavModel
        position={nodeMap['uav-2'].position}
        phase={2.2}
        highlighted={isHighlighted(nodeMap['uav-2'])}
        dimmed={isDimmed(nodeMap['uav-2'])}
        paused={paused}
        onHover={(h) => onHoverNode(h ? 'uav-2' : null)}
        onClick={() => onSelectNode('uav-2')}
      />

      {/* Intelligent Surface (RIS) */}
      <RisPanelModel
        position={nodeMap['ris-1'].position}
        highlighted={isHighlighted(nodeMap['ris-1'])}
        dimmed={isDimmed(nodeMap['ris-1'])}
        paused={paused}
        onHover={(h) => onHoverNode(h ? 'ris-1' : null)}
        onClick={() => onSelectNode('ris-1')}
      />

      {/* Terrestrial World */}
      <TerrestrialWorld
        paused={paused}
        towerHighlighted={isHighlighted(nodeMap['twr-1'])}
        gsHighlighted={isHighlighted(nodeMap['gs-1'])}
        dimmedTower={isDimmed(nodeMap['twr-1'])}
        dimmedGs={isDimmed(nodeMap['gs-1'])}
        onHoverNode={onHoverNode}
        onSelectNode={onSelectNode}
      />

      {/* Underwater World */}
      <UnderwaterWorld
        paused={paused}
        shipHighlighted={isHighlighted(nodeMap['ship-1'])}
        subHighlighted={isHighlighted(nodeMap['sub-1'])}
        auvHighlighted={isHighlighted(nodeMap['auv-1'])}
        onHoverNode={onHoverNode}
        onSelectNode={onSelectNode}
      />

      {/* Subtle Technical Annotations for Active/Hovered Node */}
      {focusedNodeId && nodeMap[focusedNodeId] && (
        <Html
          position={[
            nodeMap[focusedNodeId].position[0],
            nodeMap[focusedNodeId].position[1] + 0.65,
            nodeMap[focusedNodeId].position[2],
          ]}
          center
          distanceFactor={12}
          style={{ pointerEvents: 'none' }}
        >
          <div className="eco-3d-tag">
            <span>{nodeMap[focusedNodeId].code}</span>
          </div>
        </Html>
      )}
    </>
  );
}

export function EcosystemCanvas(
  props: SceneProps & { inView: boolean }
) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 2.5, 19.6], fov: 38, near: 0.1, far: 65 }}
      frameloop={props.inView ? 'always' : 'demand'}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onPointerMissed={() => props.onHoverNode(null)}
    >
      <SceneContent {...props} />
    </Canvas>
  );
}
