"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// Wireframe render of the real SO-101 follower arm, rendered as an
// interactive hero backdrop. The geometry is not hand-drawn: it is the
// edge outline of the official SO-101 CAD meshes and the joint tree and
// limits come from the official SO-101 URDF (so101_new_calib.urdf) in
// TheRobotStudio/SO-ARM100 (Apache-2.0). See public/assets/so101/README.md.
// Renders a single static frame when the user prefers reduced motion.

type JointDef = {
  name: string;
  type: string;
  parent: string;
  child: string;
  xyz: number[];
  rpy: number[];
  axis: number[];
  lower: number | null;
  upper: number | null;
};

const MODEL_URL = "/assets/so101";
const SCALE = 10; // metres -> scene units

function urdfEuler(rpy: number[]) {
  // URDF rpy is fixed-axis XYZ, which is Euler order "ZYX" in three.js
  return new THREE.Euler(rpy[0], rpy[1], rpy[2], "ZYX");
}

export default function HeroScene({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / mount.clientHeight, 0.1, 100);
    const fit = () => (camera.aspect < 1 ? Math.min(2.4, 1 / camera.aspect) : 1);
    let zoom = fit();
    camera.position.set(4.9 * zoom, 3.1, 7.3 * zoom);
    camera.lookAt(0, 1.7, 0);

    const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
    const dimMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 });

    // Dark fill with a view-angle rim, so rounded printed parts read as solid
    // (hidden-line look) while the overall style stays monochrome wireframe.
    const fillMat = new THREE.ShaderMaterial({
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
      vertexShader: `varying vec3 vPos; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vPos = mv.xyz; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vPos; void main(){
        vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
        float facing = abs(dot(n, normalize(-vPos)));
        float rim = pow(1.0 - facing, 2.2);
        gl_FragColor = vec4(vec3(0.03) + vec3(0.55) * rim, 1.0);
      }`,
    });

    // URDF is Z-up; three.js is Y-up.
    const root = new THREE.Group();
    scene.add(root);
    const model = new THREE.Group();
    model.rotation.x = -Math.PI / 2;
    model.scale.setScalar(SCALE);
    model.position.x = -0.0388 * SCALE; // put the shoulder-pan axis on the spin axis
    root.add(model);

    const joints: Record<string, { node: THREE.Group; def: JointDef }> = {};
    const geometries: THREE.BufferGeometry[] = [];

    async function load() {
      const meta = (await (await fetch(`${MODEL_URL}/so101.json`)).json()) as {
        links: Record<string, { verts: number; escale: number; solid: { scale: number; big: boolean; nverts: number; ntris: number } | null }>;
        joints: JointDef[];
      };
      const linkGroups: Record<string, THREE.Group> = {};
      for (const name of Object.keys(meta.links)) linkGroups[name] = new THREE.Group();

      await Promise.all(
        Object.entries(meta.links).map(async ([name, info]) => {
          if (!info.verts) return;
          const [edgeBuf, posBuf, idxBuf] = await Promise.all([
            fetch(`${MODEL_URL}/${name}.bin`).then((r) => r.arrayBuffer()),
            info.solid ? fetch(`${MODEL_URL}/${name}.pos`).then((r) => r.arrayBuffer()) : null,
            info.solid ? fetch(`${MODEL_URL}/${name}.idx`).then((r) => r.arrayBuffer()) : null,
          ]);
          if (info.solid && posBuf && idxBuf) {
            const q = new Int16Array(posBuf);
            const pos = new Float32Array(q.length);
            for (let i = 0; i < q.length; i++) pos[i] = q[i] * info.solid.scale;
            const sg = new THREE.BufferGeometry();
            sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
            sg.setIndex(new THREE.BufferAttribute(info.solid.big ? new Uint32Array(idxBuf) : new Uint16Array(idxBuf), 1));
            geometries.push(sg);
            linkGroups[name].add(new THREE.Mesh(sg, fillMat));
          }
          const geo = new THREE.BufferGeometry();
          const eq = new Int16Array(edgeBuf);
          const ep = new Float32Array(eq.length);
          for (let i = 0; i < eq.length; i++) ep[i] = eq[i] * info.escale;
          geo.setAttribute("position", new THREE.BufferAttribute(ep, 3));
          geometries.push(geo);
          linkGroups[name].add(new THREE.LineSegments(geo, lineMat));
        })
      );
      if (disposed) return;

      for (const def of meta.joints) {
        const node = new THREE.Group();
        node.position.set(def.xyz[0], def.xyz[1], def.xyz[2]);
        node.setRotationFromEuler(urdfEuler(def.rpy));
        const mover = new THREE.Group(); // holds the joint rotation
        node.add(mover);
        mover.add(linkGroups[def.child]);
        linkGroups[def.parent].add(node);
        joints[def.name] = { node: mover, def };
      }
      model.add(linkGroups["base_link"]);
      setPose(0);
      if (reduced) renderer.render(scene, camera);
    }

    function setJoint(name: string, value: number) {
      const j = joints[name];
      if (!j) return;
      const lo = j.def.lower ?? -Math.PI;
      const hi = j.def.upper ?? Math.PI;
      const v = Math.min(hi, Math.max(lo, value));
      j.node.quaternion.setFromAxisAngle(new THREE.Vector3(...j.def.axis), v);
    }

    // new_calib convention: joint zero is the middle of each joint range
    function setPose(t: number) {
      if (reduced) {
        setJoint("shoulder_pan", 0.2);
        setJoint("shoulder_lift", -0.5);
        setJoint("elbow_flex", 0.6);
        setJoint("wrist_flex", 0.4);
        setJoint("wrist_roll", 0);
        setJoint("gripper", 0.5);
        return;
      }
      setJoint("shoulder_pan", Math.sin(t * 0.35) * 0.6);
      setJoint("shoulder_lift", -0.45 + Math.sin(t * 0.5) * 0.4);
      setJoint("elbow_flex", 0.55 + Math.sin(t * 0.5 + 1.1) * 0.5);
      setJoint("wrist_flex", 0.4 + Math.sin(t * 0.8 + 0.4) * 0.5);
      setJoint("wrist_roll", Math.sin(t * 0.4) * 1.2);
      setJoint("gripper", 0.55 + Math.sin(t * 0.9) * 0.5);
    }

    load().catch(() => {});

    // Dimension cage around the arm (technical-drawing flavor)
    const cageGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(4.4, 4.4, 4.4), 12);
    const cage = new THREE.LineSegments(cageGeo, dimMat);
    cage.position.y = 2.2;
    scene.add(cage);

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
      zoom = fit();
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    const clock = new THREE.Clock();
    function frame() {
      const t = clock.getElapsedTime();
      root.rotation.y = t * 0.25 + pointerX * 0.3;
      setPose(t);
      cage.rotation.y = -t * 0.06;
      camera.position.x = (4.9 + pointerX * 0.5) * zoom;
      camera.position.z = 7.3 * zoom;
      camera.position.y = 3.1 - pointerY * 0.4;
      camera.lookAt(0, 1.7, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    }

    if (reduced) {
      root.rotation.y = 0.6;
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(frame);
    }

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
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
      geometries.forEach((g) => g.dispose());
      cageGeo.dispose();
      lineMat.dispose();
      fillMat.dispose();
      dimMat.dispose();
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
