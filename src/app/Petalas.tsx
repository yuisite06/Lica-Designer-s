"use client";
import { useEffect, useRef } from "react";

const SVG = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 70'><defs><radialGradient id='g' cx='.5' cy='.2' r='.9'><stop stop-color='#d8203a'/><stop offset='.6' stop-color='#9c0b1f'/><stop offset='1' stop-color='#3a070e'/></radialGradient></defs><path fill='url(#g)' d='M30 68C12 60-2 40 5 20C10 4 24 0 30 9C37 0 52 4 56 20C62 42 46 61 30 68Z'/><path fill='none' stroke='#f07884' stroke-opacity='.35' d='M30 64C27 45 29 28 30 14'/></svg>",
)}")`;

export default function Petalas() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = box.current!;
    const n = innerWidth < 760 ? 10 : 18;
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const petalas = Array.from({ length: n }, (_, i) => {
      // camada 0 = fundo, 1 = meio, 2 = frente
      const z = i < n * 0.5 ? 0 : i < n * 0.85 ? 1 : 2;
      const d = document.createElement("i");
      const t = [14, 24, 44][z] * (innerWidth < 760 ? 0.8 : 1);
      d.style.cssText = `width:${t}px;height:${t * 1.15}px;background-image:${SVG};filter:${z === 2 ? "blur(2px)" : "none"}`;
      el.appendChild(d);
      return { d, z, t, x: rnd(0, innerWidth), y: rnd(-innerHeight, innerHeight), v: [28, 45, 70][z] * rnd(0.8, 1.2), fase: rnd(0, 6.3), giro: rnd(0.5, 1.4), dx: 0, o: 0 };
    });

    let mx = -999, my = -999, sy = scrollY, impulso = 0, id = 0, antes = performance.now(), q = 0;
    let areas: DOMRect[] = [];
    const mouse = (e: PointerEvent) => { if (e.pointerType === "mouse") { mx = e.clientX; my = e.clientY; } };

    const passo = (agora: number) => {
      const dt = Math.min((agora - antes) / 1000, 0.05);
      antes = agora;
      impulso += (Math.min(Math.abs(scrollY - sy) / 12, 4) - impulso) * 0.08;
      sy = scrollY;
      // onde há texto, botão ou mapa, a pétala some
      if (q++ % 6 === 0)
        areas = Array.from(document.querySelectorAll("h1 span,h2,main p,main a,dl,iframe,.texto,.encomenda li>a>span,footer b,footer a,.barra"), (e) => e.getBoundingClientRect())
          .filter((r) => r.bottom > 0 && r.top < innerHeight);
      const s = agora / 1000;
      for (const p of petalas) {
        p.y += p.v * (1 + impulso) * dt;
        if (p.y > innerHeight + 60) { p.y = -60; p.x = rnd(0, innerWidth); }
        const x = p.x + Math.sin(s * p.giro + p.fase) * (18 + p.z * 16);
        const ex = x - mx, ey = p.y - my, dist = Math.hypot(ex, ey);
        const alvo = dist < 160 ? (ex / (dist || 1)) * (160 - dist) * 0.5 : 0;
        p.dx += (alvo - p.dx) * 0.05;
        const px = x + p.dx;
        const coberta = areas.some((r) => px + p.t > r.left && px < r.right && p.y + p.t > r.top && p.y < r.bottom);
        p.o += ([0.5, 0.85, 1][p.z] - p.o) * 0.2;
        p.d.style.opacity = String(p.o);
        p.d.style.transform = `translate3d(${px}px,${p.y}px,0) perspective(400px) rotateX(${Math.sin(s * p.giro + p.fase) * 65}deg) rotateY(${s * p.giro * 50 + p.fase * 57}deg) rotateZ(${Math.sin(s * 0.7 + p.fase) * 50}deg)`;
      }
      id = requestAnimationFrame(passo);
    };
    const visivel = () => {
      cancelAnimationFrame(id);
      if (!document.hidden) { antes = performance.now(); id = requestAnimationFrame(passo); }
    };
    visivel();
    addEventListener("pointermove", mouse);
    document.addEventListener("visibilitychange", visivel);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("pointermove", mouse);
      document.removeEventListener("visibilitychange", visivel);
      el.replaceChildren();
    };
  }, []);

  return <div ref={box} className="petalas" aria-hidden="true" />;
}
