"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

interface Hero3DCanvasProps {
  scrubProgressRef?: React.MutableRefObject<number>;
}

/**
 * Interactive 3D wireframe + red halftone particle sculpture built with Three.js.
 * Syncs cleanly with scroll scrub progress and responds to cursor movement behind Hero video.
 */
export function Hero3DCanvas({ scrubProgressRef }: Hero3DCanvasProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isCompact = width < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isCompact,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = isCompact ? 8.2 : 6.8;

    const group = new THREE.Group();
    scene.add(group);

    // Outer architectural wireframe polyhedron (Monochrome White) — framed wide behind Hero video subject
    const icoGeo = new THREE.IcosahedronGeometry(2.85, isCompact ? 1 : 2);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wireMesh);

    // Inner crimson halftone point-cloud knot (#FF2A2A)
    const knotGeo = new THREE.TorusKnotGeometry(
      1.68,
      0.42,
      isCompact ? 76 : 128,
      isCompact ? 12 : 18
    );
    const pointsMat = new THREE.PointsMaterial({
      color: 0xff2a2a,
      size: isCompact ? 0.05 : 0.042,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });
    const pointsMesh = new THREE.Points(knotGeo, pointsMat);
    group.add(pointsMesh);

    // Outer equatorial orbital ring (Fine White Line)
    const ringGeo = new THREE.TorusGeometry(3.45, 0.01, 8, isCompact ? 64 : 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.28,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 7;
    group.add(ringMesh);

    let pointerX = 0;
    let pointerY = 0;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer) return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.7;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };

    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", onResize, { passive: true });

    let animId = 0;
    const clock = new THREE.Clock();
    let smoothScrub = 0;

    const animate = () => {
      if (document.visibilityState === "hidden") {
        animId = 0;
        return;
      }

      const t = clock.getElapsedTime();
      const targetScrub = scrubProgressRef?.current ?? 0;
      smoothScrub += (targetScrub - smoothScrub) * 0.08;

      const scaleBoost = 1 + smoothScrub * 0.14;
      group.scale.setScalar(scaleBoost);

      wireMesh.rotation.y = t * 0.12 + smoothScrub * Math.PI * 0.9;
      wireMesh.rotation.x = Math.sin(t * 0.25) * 0.14 + smoothScrub * 0.55;

      pointsMesh.rotation.y = -t * 0.22 - smoothScrub * Math.PI * 1.15;
      pointsMesh.rotation.z = t * 0.09 + smoothScrub * 0.4;

      ringMesh.rotation.z = t * 0.16 + smoothScrub * Math.PI * 0.6;
      ringMesh.rotation.x = Math.PI / 2.6 + smoothScrub * 0.35;

      group.rotation.y += (pointerX - group.rotation.y) * 0.045;
      group.rotation.x += (-pointerY - group.rotation.x) * 0.045;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible" && animId === 0) {
        clock.getDelta();
        animId = requestAnimationFrame(animate);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      if (finePointer) {
        window.removeEventListener("pointermove", onPointerMove);
      }
      document.removeEventListener("visibilitychange", onVisibility);
      icoGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      knotGeo.dispose();
      pointsMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion, scrubProgressRef]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] opacity-95"
    />
  );
}
