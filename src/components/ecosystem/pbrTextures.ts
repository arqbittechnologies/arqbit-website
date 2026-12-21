'use client';

import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export function createSolarPanelTextures() {
  const [albedoCanvas, aCtx] = makeCanvas(512, 256);
  const [bumpCanvas, bCtx] = makeCanvas(512, 256);

  // Deep blue-black photovoltaic silicon base
  aCtx.fillStyle = '#0B1D33';
  aCtx.fillRect(0, 0, 512, 256);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 512, 256);

  const cols = 8;
  const rows = 4;
  const cw = 512 / cols;
  const ch = 256 / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw;
      const y = r * ch;

      // Subtle wafer tint variation
      aCtx.fillStyle = (r + c) % 2 === 0 ? '#0E2440' : '#0B1E36';
      aCtx.fillRect(x + 2, y + 2, cw - 4, ch - 4);

      // Fine silver fingers
      aCtx.strokeStyle = 'rgba(185, 205, 225, 0.25)';
      aCtx.lineWidth = 1;
      for (let f = 1; f < 4; f++) {
        aCtx.beginPath();
        aCtx.moveTo(x + 3, y + (ch / 4) * f);
        aCtx.lineTo(x + cw - 3, y + (ch / 4) * f);
        aCtx.stroke();
      }

      // Cell seam border
      aCtx.strokeStyle = '#9FB2C4';
      aCtx.lineWidth = 2;
      aCtx.strokeRect(x + 1, y + 1, cw - 2, ch - 2);

      bCtx.strokeStyle = '#202020';
      bCtx.lineWidth = 3;
      bCtx.strokeRect(x + 1, y + 1, cw - 2, ch - 2);
    }
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

export function createMliFoilTexture() {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  // Crinkled Kapton foil facets
  for (let i = 0; i < 220; i++) {
    const x = ((i * 73) % 256);
    const y = ((i * 137) % 256);
    const w = 14 + (i % 24);
    const h = 10 + ((i * 7) % 20);
    const shade = 90 + ((i * 43) % 130);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y + ((i % 9) - 4));
    ctx.lineTo(x + w * 0.7, y + h);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export function createBrushedMetalTexture() {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const v = 112 + ((y * 37) % 32);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createParabolicDishGeometry(
  radius: number,
  depth: number,
  segments = 28
) {
  const pts: THREE.Vector2[] = [];
  const steps = 12;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = t * radius;
    const y = t * t * depth;
    pts.push(new THREE.Vector2(r, y));
  }
  return new THREE.LatheGeometry(pts, segments);
}

export function createSubHullGeometry(length: number, radius: number) {
  const pts: THREE.Vector2[] = [];
  const steps = 20;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 (stern) -> 1 (bow)
    const y = (t - 0.5) * length;
    // Hydrodynamic teardrop profile
    const r =
      Math.sin(Math.pow(t, 0.72) * Math.PI) * radius;
    pts.push(new THREE.Vector2(Math.max(r, 0.002), y));
  }
  const geo = new THREE.LatheGeometry(pts, 24);
  geo.rotateZ(-Math.PI / 2); // Align along X axis
  return geo;
}
