'use client';

import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  LAYER_OPTIONS,
  LayerId,
  NETWORK_LINKS,
  NETWORK_NODES,
} from './ecosystemData';

const EcosystemCanvas = dynamic(
  () => import('./EcosystemCanvas').then((m) => m.EcosystemCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="eco-canvas-fallback">
        <span>Initialising 3D Aerospace Network Topology…</span>
      </div>
    ),
  }
);

export function NetworkEcosystemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activeLayer, setActiveLayer] = useState<LayerId>('all');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [showLinks, setShowLinks] = useState(true);
  const [paused, setPaused] = useState(false);
  const [zoomDelta, setZoomDelta] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) setPaused(true);

    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeNode = useMemo(() => {
    const targetId = hoveredNodeId ?? selectedNodeId;
    if (!targetId) return null;
    return NETWORK_NODES.find((n) => n.id === targetId) ?? null;
  }, [hoveredNodeId, selectedNodeId]);

  const handleSelectLayer = (layer: LayerId) => {
    setActiveLayer(layer);
    setSelectedNodeId(null);
  };

  const handleReset = () => {
    setActiveLayer('all');
    setSelectedNodeId(null);
    setHoveredNodeId(null);
    setZoomDelta(0);
    setResetSignal((s) => s + 1);
  };

  return (
    <section
      ref={sectionRef}
      className="eco-outer"
      id="ecosystem"
      aria-labelledby="eco-heading"
    >
      <div className="eco-frame">
        {/* Top Aerospace Command Bar */}
        <div className="eco-topbar">
          <div className="eco-topbar-left">
            <span className="eco-plus" aria-hidden="true">
              +
            </span>
            <span id="eco-heading">One Network · Many Possibilities</span>
          </div>
          <div className="eco-topbar-right">
            <span className="eco-coords">
              SIMULATED TOPOLOGY · {NETWORK_NODES.length} NODES ·{' '}
              {NETWORK_LINKS.length} LINKS
            </span>
            <span
              className={`eco-beacon${paused ? ' eco-beacon--paused' : ''}`}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Layer Navigation & Camera Controls */}
        <div className="eco-controls-row">
          <div
            className="eco-layer-bar"
            role="group"
            aria-label="Focus 3D network layer"
          >
            {LAYER_OPTIONS.map((layer) => (
              <button
                key={layer.id}
                type="button"
                className="eco-layer-pill"
                aria-pressed={activeLayer === layer.id}
                onClick={() => handleSelectLayer(layer.id)}
              >
                <span className="eco-layer-num">{layer.num}</span>
                <span>{layer.label}</span>
              </button>
            ))}
          </div>

          <div className="eco-sim-controls" role="group" aria-label="3D view controls">
            <button
              type="button"
              className="eco-ctrl-btn"
              onClick={() => setZoomDelta((z) => Math.min(z + 1, 3))}
              aria-label="Zoom in"
              title="Zoom in"
            >
              +
            </button>
            <button
              type="button"
              className="eco-ctrl-btn"
              onClick={() => setZoomDelta((z) => Math.max(z - 1, -2))}
              aria-label="Zoom out"
              title="Zoom out"
            >
              −
            </button>
            <button
              type="button"
              className="eco-ctrl-btn"
              onClick={() => setShowLinks((v) => !v)}
              aria-pressed={showLinks}
            >
              {showLinks ? 'Links On' : 'Links Off'}
            </button>
            <button
              type="button"
              className="eco-ctrl-btn"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button type="button" className="eco-ctrl-btn" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>

        {/* 3D WebGL Stage + Floating Telemetry HUD */}
        <div className="eco-stage-3d">
          <EcosystemCanvas
            inView={inView}
            activeLayer={activeLayer}
            hoveredNodeId={hoveredNodeId}
            selectedNodeId={selectedNodeId}
            showLinks={showLinks}
            paused={paused}
            zoomDelta={zoomDelta}
            resetSignal={resetSignal}
            onHoverNode={setHoveredNodeId}
            onSelectNode={(id) =>
              setSelectedNodeId((prev) => (prev === id ? null : id))
            }
          />

          {/* Compact Translucent Dark-Glass Telemetry Panel */}
          <aside className="eco-hud" aria-live="polite">
            {activeNode ? (
              <>
                <div className="eco-hud-head">
                  <span className="eco-hud-code">{activeNode.code}</span>
                  <span className="eco-hud-status">{activeNode.status}</span>
                </div>
                <p className="eco-hud-title">{activeNode.name}</p>
                <dl className="eco-hud-grid">
                  <div>
                    <dt>Altitude</dt>
                    <dd>{activeNode.altitude}</dd>
                  </div>
                  <div>
                    <dt>Link</dt>
                    <dd>{activeNode.transmission}</dd>
                  </div>
                  <div>
                    <dt>Peers</dt>
                    <dd>{activeNode.connections.join(' · ')}</dd>
                  </div>
                </dl>
              </>
            ) : (
              <>
                <div className="eco-hud-head">
                  <span className="eco-hud-code">3D COMMAND VIEW</span>
                  <span className="eco-hud-status">
                    {paused ? 'Paused' : 'Live Sim'}
                  </span>
                </div>
                <p className="eco-hud-hint">
                  Drag to orbit · Hover or click any 3D node for telemetry ·
                  Select a layer pill to fly camera.
                </p>
              </>
            )}
          </aside>
        </div>

        {/* Bottom Editorial Strip */}
        <div className="eco-bottom">
          <p className="eco-closing">
            Intelligence across <span>every layer.</span>
          </p>
          <div className="eco-legend" aria-label="Signal legend">
            <span className="eco-legend-item">
              <span className="eco-dot eco-dot--lime" /> Optical / RF Telemetry
            </span>
            <span className="eco-legend-item">
              <span className="eco-dot eco-dot--amber" /> Aerial &amp; Acoustic Relay
            </span>
            <span className="eco-legend-item">
              <span className="eco-dot eco-dot--ivory" /> Ground Infrastructure
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
