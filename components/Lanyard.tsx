"use client";
import { createElement, useEffect, useMemo, useRef, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { SiReact, SiNextdotjs, SiJavascript, SiTypescript, SiTailwindcss, SiHtml5, SiNodedotjs, SiPostgresql, SiFigma, SiGit } from "react-icons/si";
import * as THREE from "three";

const W = 660, H = 930;
const icons = [
  [SiReact, "#61dafb"], [SiNextdotjs, "#ffffff"], [SiJavascript, "#f7df1e"], [SiTypescript, "#3178c6"], [SiTailwindcss, "#38bdf8"],
  [SiHtml5, "#e34f26"], [SiNodedotjs, "#5fa04e"], [SiPostgresql, "#6b9bd2"], [SiFigma, "#f24e1e"], [SiGit, "#f05032"],
] as const;

const load = (src: string) =>
  new Promise<HTMLImageElement>((ok, fail) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = fail;
    i.src = src;
  });

function background(g: CanvasRenderingContext2D) {
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0b0b12");
  bg.addColorStop(1, "#15183a");
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
}

async function drawFront(g: CanvasRenderingContext2D) {
  background(g);
  const img = await load("/pp1.png").catch(() => load("/image/me.jpg"));
  const s = Math.max(W / img.width, 500 / img.height);
  g.drawImage(img, (W - img.width * s) / 2, H - img.height * s, img.width * s, img.height * s);
  g.globalCompositeOperation = "saturation"; // black and white
  g.fillStyle = "#808080";
  g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "source-over";

  const fade = g.createLinearGradient(0, 520, 0, H);
  fade.addColorStop(0, "transparent");
  fade.addColorStop(0.65, "rgba(0,0,0,0.92)");
  g.fillStyle = fade;
  g.fillRect(0, 520, W, H - 520);

  g.fillStyle = "#facc15";
  g.beginPath(); g.arc(70, 80, 16, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#fff";
  g.font = "bold 34px sans-serif";
  g.fillText("PRASUNA • PORTFOLIO", 100, 92);

  g.font = '700 96px "Arial Narrow", Impact, sans-serif';
  g.fillText("PRASUNA", 50, 690, 560);
  g.fillStyle = "#facc15";
  g.fillText("SHAHI DULAL", 50, 780, 560);
  g.fillStyle = "#ddd";
  g.font = "bold 28px sans-serif";
  g.fillText("FRONTEND DEVELOPER", 52, 835);
  g.fillText("UI/UX ENTHUSIAST", 52, 870);
  g.fillStyle = "#facc15";
  g.fillText("////", 560, 900);
}

async function drawBack(g: CanvasRenderingContext2D) {
  background(g);
  const spots = [[90, 100, -0.3], [400, 70, 0.25], [240, 230, 0.15], [480, 290, -0.2], [70, 390, 0.3],
    [300, 450, -0.15], [460, 540, 0.3], [130, 630, -0.25], [330, 740, 0.2], [80, 790, 0.1]];
  await Promise.all(icons.map(async ([Icon, color], i) => {
    const svg = renderToStaticMarkup(createElement(Icon, { size: 128, color }));
    const img = await load(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
    const [x, y, angle] = spots[i];
    g.save();
    g.translate(x + 55, y + 55);
    g.rotate(angle);
    g.drawImage(img, -55, -55, 110, 110);
    g.restore();
  }));
}

function useFace(draw: (g: CanvasRenderingContext2D) => Promise<void>) {
  const [tex, setTex] = useState<THREE.CanvasTexture | null>(null);
  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    draw(c.getContext("2d")!).then(() => {
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 16;
      setTex(t);
    });
  }, [draw]);
  return tex;
}

function weave() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  for (let x = 0; x < 64; x += 8)
    for (let y = 0; y < 64; y += 8) {
      g.fillStyle = (x + y) % 16 ? "#999" : "#eee";
      g.fillRect(x + 1, y + 1, 6, 6);
    }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(24, 3);
  return t;
}

function Rig() {
  const front = useFace(drawFront);
  const back = useFace(drawBack);
  const fabric = useMemo(weave, []);
  const get = useThree((st) => st.get);
  const card = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const straps = useRef<(THREE.Mesh | null)[]>([]);
  const tap = useRef<ReturnType<typeof setTimeout> | null>(null);
  const s = useRef({ x: 0.8, y: 1.6, vx: 0, vy: 0, flip: 0, press: false, drag: false, sx: 0, sy: 0 });

  const world = () => {
    const { pointer, viewport } = get();
    return [(pointer.x * viewport.width) / 2, (pointer.y * viewport.height) / 2];
  };

  function down() {
    const [x, y] = world();
    Object.assign(s.current, { press: true, drag: false, sx: x, sy: y });
  }

  function up() {
    const p = s.current;
    if (p.press && !p.drag) {
      if (tap.current) {          // second tap: stretch
        clearTimeout(tap.current);
        tap.current = null;
        p.vy = -0.8;
      } else {                    // first tap: flip
        tap.current = setTimeout(() => { p.flip += Math.PI; tap.current = null; }, 250);
      }
    }
    p.press = p.drag = false;
  }

  useFrame(() => {
    const p = s.current;
    const [mx, my] = world();
    if (p.press && !p.drag && Math.hypot(mx - p.sx, my - p.sy) > 0.15) p.drag = true;
    if (p.drag) {
      p.vx = mx - p.sx; p.vy = my - p.sy;
      p.sx = mx; p.sy = my;
    } else {
      p.vx = (p.vx - p.x * 0.012) * 0.96;
      p.vy = (p.vy - (p.y - 1.6) * 0.05) * 0.9;
    }
    p.x += p.vx; p.y += p.vy;
    card.current!.position.set(p.x, p.y, 0);
    card.current!.rotation.z = Math.atan2(p.x, 4.2 - p.y);
    spin.current!.rotation.y += (p.flip - spin.current!.rotation.y) * 0.1;

    straps.current.forEach((m, i) => {
      if (!m) return;
      const side = i ? 1 : -1;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.7, 4.2, 0),
        new THREE.Vector3(p.x * 0.5 + side * 0.25, (4.2 + p.y) / 2, side * 0.15),
        new THREE.Vector3(p.x, p.y, 0),
      ]);
      m.geometry.dispose();
      m.geometry = new THREE.TubeGeometry(curve, 40, 0.1, 10);
    });
  });

  const metal = <meshStandardMaterial color="#d8c08a" metalness={0.8} roughness={0.3} />;

  return (
    <>
      {[0, 1].map((i) => (
        <mesh key={i} ref={(m) => { straps.current[i] = m; }}>
          <meshStandardMaterial color="#3a3a42" map={fabric} bumpMap={fabric} bumpScale={3} roughness={0.85} />
        </mesh>
      ))}
      <group ref={card}>
        <mesh><torusGeometry args={[0.17, 0.045, 16, 32]} />{metal}</mesh>
        <mesh position={[0, -0.27, 0]}><cylinderGeometry args={[0.09, 0.13, 0.25, 24]} />{metal}</mesh>
        <group
          ref={spin}
          scale={1.3} // card size
          position={[0, -2.38, 0]}
          onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); down(); }}
          onPointerUp={up}
          onPointerCancel={() => { s.current.press = s.current.drag = false; }}
        >
          <RoundedBox args={[2.2, 3.1, 0.1]} radius={0.05} smoothness={6}>
            <meshStandardMaterial color="#1a1a22" metalness={0.5} roughness={0.4} />
          </RoundedBox>
          {front && (
            <mesh position={[0, 0, 0.056]}>
              <planeGeometry args={[2.1, 2.96]} />
              <meshBasicMaterial map={front} toneMapped={false} />
            </mesh>
          )}
          {back && (
            <mesh position={[0, 0, -0.056]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[2.1, 2.96]} />
              <meshBasicMaterial map={back} toneMapped={false} />
            </mesh>
          )}
        </group>
      </group>
    </>
  );
}

export default function Lanyard() {
  return (
    <div className="h-[640px] w-full overflow-hidden rounded-3xl">
      <Canvas flat camera={{ position: [0, 0, 14], fov: 30 }} dpr={[1, 2]} style={{ touchAction: "pan-y" }}>
         <color attach="background" args={["#08090d"]} />
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <Rig />
      </Canvas>
    </div>
  );
}