export type LayerId =
  | 'all'
  | 'orbital'
  | 'aerial'
  | 'ris'
  | 'terrestrial'
  | 'underwater';

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

export interface NetworkNode {
  id: string;
  code: string;
  name: string;
  layer: Exclude<LayerId, 'all'>;
  altitude: string;
  transmission: string;
  status: 'Nominal' | 'Active Relay' | 'Subsea Sync';
  position: [number, number, number];
  connections: string[];
}

export interface NetworkLink {
  id: string;
  from: string;
  to: string;
  fromPos: [number, number, number];
  toPos: [number, number, number];
  layers: Exclude<LayerId, 'all'>[];
  kind: 'optical' | 'rf' | 'acoustic';
  color: string;
}

export const LAYER_OPTIONS: Array<{
  id: LayerId;
  num: string;
  label: string;
}> = [
  { id: 'all', num: '00', label: 'All Layers' },
  { id: 'orbital', num: '01', label: 'GEO / LEO' },
  { id: 'aerial', num: '02', label: 'HAPS & UAV' },
  { id: 'ris', num: '03', label: 'Intelligent Surface' },
  { id: 'terrestrial', num: '04', label: 'Terrestrial' },
  { id: 'underwater', num: '05', label: 'Underwater' },
];

export const CAMERA_PRESETS: Record<LayerId, CameraPreset> = {
  all: { position: [0, 2.2, 18.2], target: [0, 0.65, 0] },
  orbital: { position: [0.5, 5.2, 12.6], target: [0, 3.8, 0] },
  aerial: { position: [2.8, 3.0, 10.2], target: [0, 1.5, 0] },
  ris: { position: [-4.6, 1.3, 6.6], target: [-2.8, -0.35, 0.8] },
  terrestrial: { position: [2.4, 1.5, 8.8], target: [0.2, -1.15, 0.2] },
  underwater: { position: [1.6, -2.2, 9.2], target: [0.4, -3.0, 0.2] },
};

export const NETWORK_NODES: NetworkNode[] = [
  {
    id: 'geo-1',
    code: 'SAT-GEO-01',
    name: 'GEO Backbone Satellite',
    layer: 'orbital',
    altitude: '35,786 km (Simulated)',
    transmission: 'Ka-Band / Optical Feeder',
    status: 'Nominal',
    position: [0, 5.1, -1.2],
    connections: ['LEO-01', 'LEO-02', 'HAPS-01'],
  },
  {
    id: 'leo-1',
    code: 'SAT-LEO-01',
    name: 'LEO Polar Relay α',
    layer: 'orbital',
    altitude: '550 km (Simulated)',
    transmission: 'Optical Inter-Satellite Link',
    status: 'Active Relay',
    position: [-3.8, 3.5, 0.4],
    connections: ['SAT-GEO-01', 'SAT-LEO-02', 'RIS-01'],
  },
  {
    id: 'leo-2',
    code: 'SAT-LEO-02',
    name: 'LEO Inclined Relay β',
    layer: 'orbital',
    altitude: '580 km (Simulated)',
    transmission: 'Optical / Ku-Band Downlink',
    status: 'Active Relay',
    position: [3.8, 3.4, -0.4],
    connections: ['SAT-GEO-01', 'SAT-LEO-01', 'UAV-02'],
  },
  {
    id: 'haps-1',
    code: 'HAPS-01',
    name: 'Stratospheric HAPS Platform',
    layer: 'aerial',
    altitude: '20 km (Simulated)',
    transmission: 'Wide-Area mmWave Cone',
    status: 'Active Relay',
    position: [0, 1.85, 0.2],
    connections: ['SAT-GEO-01', 'RIS-01', 'TWR-01', 'UAV-02'],
  },
  {
    id: 'uav-1',
    code: 'UAV-01',
    name: 'Tactical Quad-Rotor Relay',
    layer: 'aerial',
    altitude: '1.2 km (Simulated)',
    transmission: 'Sub-6 GHz Mesh',
    status: 'Active Relay',
    position: [-4.4, 0.9, 1.1],
    connections: ['RIS-01', 'GS-01'],
  },
  {
    id: 'uav-2',
    code: 'UAV-02',
    name: 'Maritime Aerial Relay',
    layer: 'aerial',
    altitude: '1.5 km (Simulated)',
    transmission: 'RF / Optical Relay',
    status: 'Active Relay',
    position: [3.9, 0.85, 0.9],
    connections: ['SAT-LEO-02', 'HAPS-01', 'SHIP-01'],
  },
  {
    id: 'ris-1',
    code: 'RIS-01',
    name: 'Reconfigurable Intelligent Surface',
    layer: 'ris',
    altitude: 'Ground + 18 m',
    transmission: 'Phase-Steered Beam Reflection',
    status: 'Nominal',
    position: [-2.8, -0.35, 0.8],
    connections: ['SAT-LEO-01', 'HAPS-01', 'UAV-01', 'TWR-01'],
  },
  {
    id: 'twr-1',
    code: 'TWR-01',
    name: 'Terrestrial Core Tower',
    layer: 'terrestrial',
    altitude: 'Ground + 45 m',
    transmission: '5G / Private Fiber Backhaul',
    status: 'Nominal',
    position: [0, -0.95, 0.1],
    connections: ['HAPS-01', 'RIS-01', 'GS-01', 'SUB-01'],
  },
  {
    id: 'gs-1',
    code: 'GS-01',
    name: 'Ground Optical Station',
    layer: 'terrestrial',
    altitude: 'Ground Level',
    transmission: 'Optical Gateway',
    status: 'Nominal',
    position: [-5.1, -1.35, 0.5],
    connections: ['UAV-01', 'TWR-01'],
  },
  {
    id: 'ship-1',
    code: 'SHIP-01',
    name: 'Surface Acoustic Gateway',
    layer: 'underwater',
    altitude: 'Sea Level (0 m)',
    transmission: 'RF-to-Acoustic Bridge',
    status: 'Subsea Sync',
    position: [4.2, -1.85, 0.5],
    connections: ['UAV-02', 'AUV-01'],
  },
  {
    id: 'sub-1',
    code: 'SUB-01',
    name: 'Subsea Sensor Hub',
    layer: 'underwater',
    altitude: '-320 m (Simulated)',
    transmission: 'Underwater Acoustic',
    status: 'Subsea Sync',
    position: [-0.2, -3.25, 0.3],
    connections: ['TWR-01', 'AUV-01'],
  },
  {
    id: 'auv-1',
    code: 'AUV-01',
    name: 'Autonomous Underwater Vehicle',
    layer: 'underwater',
    altitude: '-290 m (Simulated)',
    transmission: 'Directional Acoustic Link',
    status: 'Subsea Sync',
    position: [2.9, -3.15, 0.6],
    connections: ['SHIP-01', 'SUB-01'],
  },
];

export const NETWORK_LINKS: NetworkLink[] = [
  {
    id: 'geo-leo1',
    from: 'geo-1',
    to: 'leo-1',
    fromPos: [0, 5.1, -1.2],
    toPos: [-3.8, 3.5, 0.4],
    layers: ['orbital'],
    kind: 'optical',
    color: '#B7DF8A',
  },
  {
    id: 'geo-leo2',
    from: 'geo-1',
    to: 'leo-2',
    fromPos: [0, 5.1, -1.2],
    toPos: [3.8, 3.4, -0.4],
    layers: ['orbital'],
    kind: 'optical',
    color: '#B7DF8A',
  },
  {
    id: 'leo1-leo2',
    from: 'leo-1',
    to: 'leo-2',
    fromPos: [-3.8, 3.5, 0.4],
    toPos: [3.8, 3.4, -0.4],
    layers: ['orbital'],
    kind: 'optical',
    color: '#B7DF8A',
  },
  {
    id: 'geo-haps',
    from: 'geo-1',
    to: 'haps-1',
    fromPos: [0, 5.1, -1.2],
    toPos: [0, 1.85, 0.2],
    layers: ['orbital', 'aerial'],
    kind: 'rf',
    color: '#E5A952',
  },
  {
    id: 'leo1-ris',
    from: 'leo-1',
    to: 'ris-1',
    fromPos: [-3.8, 3.5, 0.4],
    toPos: [-2.8, -0.35, 0.8],
    layers: ['orbital', 'ris'],
    kind: 'optical',
    color: '#B7DF8A',
  },
  {
    id: 'leo2-uav2',
    from: 'leo-2',
    to: 'uav-2',
    fromPos: [3.8, 3.4, -0.4],
    toPos: [3.9, 0.85, 0.9],
    layers: ['orbital', 'aerial'],
    kind: 'rf',
    color: '#E5A952',
  },
  {
    id: 'haps-ris',
    from: 'haps-1',
    to: 'ris-1',
    fromPos: [0, 1.85, 0.2],
    toPos: [-2.8, -0.35, 0.8],
    layers: ['aerial', 'ris'],
    kind: 'rf',
    color: '#F3EFE4',
  },
  {
    id: 'haps-twr',
    from: 'haps-1',
    to: 'twr-1',
    fromPos: [0, 1.85, 0.2],
    toPos: [0, -0.95, 0.1],
    layers: ['aerial', 'terrestrial'],
    kind: 'optical',
    color: '#B7DF8A',
  },
  {
    id: 'haps-uav2',
    from: 'haps-1',
    to: 'uav-2',
    fromPos: [0, 1.85, 0.2],
    toPos: [3.9, 0.85, 0.9],
    layers: ['aerial'],
    kind: 'rf',
    color: '#E5A952',
  },
  {
    id: 'uav1-ris',
    from: 'uav-1',
    to: 'ris-1',
    fromPos: [-4.4, 0.9, 1.1],
    toPos: [-2.8, -0.35, 0.8],
    layers: ['aerial', 'ris'],
    kind: 'rf',
    color: '#B7DF8A',
  },
  {
    id: 'uav1-gs',
    from: 'uav-1',
    to: 'gs-1',
    fromPos: [-4.4, 0.9, 1.1],
    toPos: [-5.1, -1.35, 0.5],
    layers: ['aerial', 'terrestrial'],
    kind: 'rf',
    color: '#F3EFE4',
  },
  {
    id: 'ris-twr',
    from: 'ris-1',
    to: 'twr-1',
    fromPos: [-2.8, -0.35, 0.8],
    toPos: [0, -0.95, 0.1],
    layers: ['ris', 'terrestrial'],
    kind: 'optical',
    color: '#B7DF8A',
  },
  {
    id: 'twr-gs',
    from: 'twr-1',
    to: 'gs-1',
    fromPos: [0, -0.95, 0.1],
    toPos: [-5.1, -1.35, 0.5],
    layers: ['terrestrial'],
    kind: 'optical',
    color: '#F3EFE4',
  },
  {
    id: 'uav2-ship',
    from: 'uav-2',
    to: 'ship-1',
    fromPos: [3.9, 0.85, 0.9],
    toPos: [4.2, -1.85, 0.5],
    layers: ['aerial', 'underwater'],
    kind: 'rf',
    color: '#E5A952',
  },
  {
    id: 'twr-sub',
    from: 'twr-1',
    to: 'sub-1',
    fromPos: [0, -0.95, 0.1],
    toPos: [-0.2, -3.25, 0.3],
    layers: ['terrestrial', 'underwater'],
    kind: 'acoustic',
    color: '#B7DF8A',
  },
  {
    id: 'sub-auv',
    from: 'sub-1',
    to: 'auv-1',
    fromPos: [-0.2, -3.25, 0.3],
    toPos: [2.9, -3.15, 0.6],
    layers: ['underwater'],
    kind: 'acoustic',
    color: '#B7DF8A',
  },
  {
    id: 'ship-auv',
    from: 'ship-1',
    to: 'auv-1',
    fromPos: [4.2, -1.85, 0.5],
    toPos: [2.9, -3.15, 0.6],
    layers: ['underwater'],
    kind: 'acoustic',
    color: '#E5A952',
  },
];
