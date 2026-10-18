"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// Wireframe CAD-style articulated robot arm, rendered as an interactive
// hero backdrop. Monochrome, edges-only geometry; slow idle articulation
// with pointer parallax. Renders a single static frame when the user
// prefers reduced motion.
export default function HeroScene({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(4.9, 3.1, 7.3);
    camera.lookAt(0, 1.3, 0);

    const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
    const dimMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 });

    function edges(geo: THREE.BufferGeometry, mat: THREE.Material = lineMat) {
      return new THREE.LineSegments(new THREE.EdgesGeometry(geo, 12), mat);
    }

    const root = new THREE.Group();
    scene.add(root);

    // Base + pedestal
    const base = edges(new THREE.CylinderGeometry(1.15, 1.3, 0.18, 24));
    base.position.y = 0.09;
    root.add(base);
    const pedestal = edges(new THREE.BoxGeometry(0.9, 0.5, 0.9));
    pedestal.position.y = 0.43;
    root.add(pedestal);

    // Shoulder joint + upper arm
    const shoulder = new THREE.Group();
    shoulder.position.set(0, 0.68, 0);
    root.add(shoulder);
    const shoulderJoint = edges(new THREE.CylinderGeometry(0.34, 0.34, 0.5, 16));
    shoulderJoint.rotation.z = Math.PI / 2;
    shoulder.add(shoulderJoint);
    const upperArm = edges(new THREE.BoxGeometry(0.34, 1.9, 0.34));
    upperArm.position.y = 0.95;
    shoulder.add(upperArm);

    // Elbow joint + forearm
    const elbow = new THREE.Group();
    elbow.position.set(0, 1.9, 0);
    shoulder.add(elbow);
    const elbowJoint = edges(new THREE.CylinderGeometry(0.26, 0.26, 0.42, 16));
    elbowJoint.rotation.z = Math.PI / 2;
    elbow.add(elbowJoint);
    const forearm = edges(new THREE.BoxGeometry(0.24, 1.5, 0.24));
    forearm.position.y = 0.75;
    elbow.add(forearm);

    // Wrist + gripper
    const wrist = new THREE.Group();
    wrist.position.set(0, 1.5, 0);
    elbow.add(wrist);
    const wristJoint = edges(new THREE.SphereGeometry(0.2, 12, 8));
    wrist.add(wristJoint);
    const fingerL = edges(new THREE.BoxGeometry(0.06, 0.5, 0.06), dimMat);
    fingerL.position.set(-0.12, 0.35, 0);
    fingerL.rotation.z = 0.35;
    wrist.add(fingerL);
    const fingerR = edges(new THREE.BoxGeometry(0.06, 0.5, 0.06), dimMat);
    fingerR.position.set(0.12, 0.35, 0);
    fingerR.rotation.z = -0.35;
    wrist.add(fingerR);

    // Dimension cage around the arm (technical-drawing flavor)
    const cage = edges(new THREE.BoxGeometry(4.4, 4.4, 4.4), dimMat);
    cage.position.y = 2.2;
    scene.add(cage);

    // Ground grid
    const grid = new THREE.GridHelper(14, 28, 0xffffff, 0xffffff);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.06;
    scene.add(grid);

    let pointerX = 0;
    let pointerY = 0;
    const onPointer = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer);

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    const clock = new THREE.Clock();
    function frame() {
      const t = clock.getElapsedTime();
      root.rotation.y = t * 0.25 + pointerX * 0.3;
      shoulder.rotation.z = Math.sin(t * 0.5) * 0.22 - 0.1;
      elbow.rotation.z = Math.sin(t * 0.5 + 1.1) * 0.45 + 0.55;
      wrist.rotation.z = Math.sin(t * 0.8 + 0.4) * 0.3;
      cage.rotation.y = -t * 0.06;
      camera.position.x = 4.9 + pointerX * 0.5;
      camera.position.y = 3.1 - pointerY * 0.4;
      camera.lookAt(0, 1.3, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    }

    if (reduced) {
      // Single composed frame, no animation loop
      root.rotation.y = 0.6;
      elbow.rotation.z = 0.55;
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(frame);
    }

    // Pause when offscreen to save battery/CPU
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (reduced) return;
        if (entry.isIntersecting) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(frame);
        } else {
          cancelAnimationFrame(raf);
        }
      });
    });
    io.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
        }
      });
      lineMat.dispose();
      dimMat.dispose();
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
