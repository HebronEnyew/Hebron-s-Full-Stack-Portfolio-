"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function MovingCellsCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // 1. Scene, Camera, & Renderer setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      currentMount.clientWidth / currentMount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // 2. Mouse tracking setup
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (event: MouseEvent) => {
      mouse.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // 3. Create High-Resolution Dot Texture for Nodes
    const createCircleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.beginPath();
        ctx.arc(64, 64, 18, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
      }
      return new THREE.CanvasTexture(canvas);
    };

    // 4. Create Particles
    const particleCount = 110;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 65;
      positions[i + 1] = (Math.random() - 0.5) * 40;
      positions[i + 2] = (Math.random() - 0.5) * 25;

      velocities.push({
        x: (Math.random() - 0.5) * 0.018,
        y: (Math.random() - 0.5) * 0.018,
        z: (Math.random() - 0.5) * 0.008,
      });
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: "#e5e5e5",
      size: 0.9,        
      map: createCircleTexture(),
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 5. Create Fine Connecting Lines
    const maxConnections = particleCount * particleCount;
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(maxConnections * 6);
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      color: "#525252",
      transparent: true,
      opacity: 0.5,
      linewidth:1.5,
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    // 6. Animation Loop
    let animationFrameId: number;
    const timer = new THREE.Timer();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      timer.update();
      const elapsedTime = timer.getElapsed();

      // Smooth mouse interpolation (lerp)
      mouse.x += (mouse.targetX - mouse.x) * 0.035;
      mouse.y += (mouse.targetY - mouse.y) * 0.035;

      const posAttr = particleGeometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      // Update particle positions, boundaries, and organic wave motion
      for (let i = 0; i < particleCount; i++) {
        arr[i * 3] += velocities[i].x + Math.sin(elapsedTime * 0.5 + i) * 0.002;
        arr[i * 3 + 1] += velocities[i].y + Math.cos(elapsedTime * 0.5 + i) * 0.002;
        arr[i * 3 + 2] += velocities[i].z;

        if (arr[i * 3] > 32 || arr[i * 3] < -32) velocities[i].x *= -1;
        if (arr[i * 3 + 1] > 20 || arr[i * 3 + 1] < -20) velocities[i].y *= -1;
        if (arr[i * 3 + 2] > 12 || arr[i * 3 + 2] < -12) velocities[i].z *= -1;
      }
      posAttr.needsUpdate = true;

      // Update line connections based on distance
      let vertexIndex = 0;
      const connectionDistance = 5.0;
      const mouseWorldX = mouse.x * 20;
      const mouseWorldY = mouse.y * 12;

      for (let i = 0; i < particleCount; i++) {
        const x1 = arr[i * 3];
        const y1 = arr[i * 3 + 1];
        const z1 = arr[i * 3 + 2];

        // Magnetic link to mouse cursor if close
        const distToMouse = Math.hypot(x1 - mouseWorldX, y1 - mouseWorldY);
        if (distToMouse < 7.0) {
          linePositions[vertexIndex++] = x1;
          linePositions[vertexIndex++] = y1;
          linePositions[vertexIndex++] = z1;
          linePositions[vertexIndex++] = mouseWorldX;
          linePositions[vertexIndex++] = mouseWorldY;
          linePositions[vertexIndex++] = 0;
        }

        // Connect particles to each other
        for (let j = i + 1; j < particleCount; j++) {
          const x2 = arr[j * 3];
          const y2 = arr[j * 3 + 1];
          const z2 = arr[j * 3 + 2];

          const dist = Math.hypot(x1 - x2, y1 - y2, z1 - z2);
          if (dist < connectionDistance) {
            linePositions[vertexIndex++] = x1;
            linePositions[vertexIndex++] = y1;
            linePositions[vertexIndex++] = z1;
            linePositions[vertexIndex++] = x2;
            linePositions[vertexIndex++] = y2;
            linePositions[vertexIndex++] = z2;
          }
        }
      }

      (lineGeometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      lineGeometry.setDrawRange(0, vertexIndex / 3);

      // Smooth parallax rotation responding to cursor
      scene.rotation.y = mouse.x * 0.1;
      scene.rotation.x = -mouse.y * 0.1;

      renderer.render(scene, camera);
    };
    animate();

    // 7. Resize handling
    const handleResize = () => {
      if (!currentMount) return;
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      timer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full -z-10 pointer-events-none"
    />
  );
}