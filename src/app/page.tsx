"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Petalas from "./Petalas";

const WA = "https://wa.me/5511983392181";
const zap = (t: string) => `${WA}?text=${encodeURIComponent(t)}`;
const END = "Alameda Iraé, 371, Moema, São Paulo - SP";
const ROTA = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(END)}`;
const TOTAL = 96;
const src = (i: number) => `/frames/frame_${String(i).padStart(3, "0")}.webp`;
const CAPS = [
  ["01", "Tricô", "trico", "Malhas feitas laçada por laçada, no seu tamanho e na sua cor."],
  ["02", "Crochê", "croche", "Uma agulha, um fio e o desenho que nasce ponto a ponto."],
  ["03", "Estilo Indiano", "indiano", "Cor, estampa e caimento leve em roupas artesanais."],
];
const PEDIDOS = ["Malhas de tricô e crochê", "Roupas artesanais", "Estilo indiano", "Malharia", "Reforma de roupas", "Costura"];
const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

function agora() {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const g = (t: string) => p.find((x) => x.type === t)!.value;
  const d = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday"));
  const h = +g("hour") + +g("minute") / 60;
  return { d, aberto: d > 0 && h >= 8 && h < (d === 6 ? 14 : 18) };
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [now, setNow] = useState<ReturnType<typeof agora> | null>(null);

  useEffect(() => {
    const tick = () => setNow(agora());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      const c = canvas.current!;
      const ctx = c.getContext("2d")!;
      const state = { f: 0 };
      const draw = () => {
        const img = imgs[Math.round(state.f)];
        if (!img.complete || !img.naturalWidth) return;
        const r = Math.min(devicePixelRatio, 2);
        const W = c.width / r, H = c.height / r, tall = H > W;
        // nunca passa de 1,25x o tamanho nativo
        const s = tall ? Math.min((H * 0.64) / 720, 1.25) : Math.min(W / 1280, H / 720) * 0.85;
        const w = 1280 * s, h = 720 * s;
        const x = tall ? W / 2 - w * 0.66 : W - w;
        const y = H - h;
        ctx.setTransform(r, 0, 0, r, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, W, H);
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, x, y, w, h);
        // máscara radial: dissolve as bordas do frame no fundo
        ctx.globalCompositeOperation = "destination-in";
        ctx.translate(x + w * (tall ? 0.66 : 0.58), y + h / 2);
        ctx.scale(w * (tall ? 0.34 : 0.42), h / 2);
        const g = ctx.createRadialGradient(0, 0, 0.6, 0, 0, tall ? 1.15 : 1.08);
        g.addColorStop(0, "#000");
        g.addColorStop(1, "#0000");
        ctx.fillStyle = g;
        ctx.fillRect(-9, -9, 18, 18);
        c.style.opacity = "1";
        (c.previousElementSibling as HTMLElement).style.visibility = "hidden";
      };
      // o scroll pede o frame e a cabeça de leitura persegue
      const alvo = { f: 0 };
      let desenhado = -1;
      const seguir = (_: number, dt: number) => {
        state.f += (alvo.f - state.f) * (1 - Math.pow(0.92, dt / 16.7));
        if (Math.round(state.f) !== desenhado) {
          desenhado = Math.round(state.f);
          draw();
        }
      };
      gsap.ticker.add(seguir);
      const imgs = Array.from({ length: TOTAL }, (_, i) => {
        const im = new Image();
        im.onload = draw;
        im.src = src(i + 1);
        return im;
      });
      const size = () => {
        const r = Math.min(devicePixelRatio, 2);
        c.width = c.clientWidth * r;
        c.height = c.clientHeight * r;
        draw();
      };
      size();
      addEventListener("resize", size);

      gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "+=260%", pin: true, scrub: true } })
        .to(alvo, { f: TOTAL - 1, ease: "none", duration: 8 }, 0)
        .fromTo(".hero h1 span", { yPercent: 110 }, { yPercent: 0, stagger: 1.4, duration: 2.5, ease: "power3.out" }, 0.6)
        .fromTo(".veu", { clipPath: "circle(0% at 68% 58%)" }, { clipPath: "circle(150% at 68% 58%)", duration: 2.2, ease: "power2.in" }, 8.3);

      gsap.timeline({ scrollTrigger: { trigger: ".manifesto", start: "top top", end: "+=150%", pin: true, scrub: true } })
       .fromTo(".manifesto p i", { opacity: 0 }, { opacity: 1, stagger: 0.1, duration: 0.3 })
       .to({}, { duration: 0.8 });

      gsap.utils.toArray<HTMLElement>(".cap").forEach((el) => {
        gsap.fromTo(el.querySelector(".trama"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top top", scrub: true } });
      });

      document.fonts.ready.then(() => ScrollTrigger.refresh());

      return () => {
        removeEventListener("resize", size);
        gsap.ticker.remove(raf);
        gsap.ticker.remove(seguir);
        lenis.destroy();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      <Petalas />
      <header className="topo">
        <b>Lica Designer’s</b>
      </header>
      <main>
        <section className="hero">
          <img src={src(TOTAL)} alt="Rosa vermelha aberta" />
          <canvas ref={canvas} aria-hidden="true" />
          <div className="titulo">
            <h1>{["Feito à mão,", "ponto a ponto."].map((t) => <i key={t}><span>{t}</span></i>)}</h1>
            <a className="botao" href={WA}>Encomendar pelo WhatsApp</a>
          </div>
          <div className="veu" />
        </section>

        <div className="corpo">
          <section className="manifesto">
            <p>{"Roupa boa tem tempo, tem toque e tem a mão de quem fez.".split(" ").map((w, i) => <i key={i}>{w} </i>)}</p>
            <span>Ateliê de costura de Maria Aparecida, em Moema.</span>
          </section>

          <div>{CAPS.map(([n, nome, cls, txt]) => (
            <section key={n} className={`cap ${cls}`}>
              <div className="trama" />
              <div className="texto">
                <b>{n}</b>
                <h2>{nome}</h2>
                <p>{txt}</p>
                <a href={zap(`Olá! Quero encomendar uma peça: ${nome}.`)}>Pedir em {nome.toLowerCase()}</a>
              </div>
            </section>
          ))}

          </div>
          <section className="encomenda">
            <h2>Sob encomenda</h2>
            <p>Escolha por onde começar. Preço e prazo são combinados na conversa.</p>
            <ul>
              {PEDIDOS.map((s, i) => (
                <li key={s}>
                  <a href={zap(`Olá! Quero fazer um pedido: ${s}.`)}>
                    <div className={`amostra ${["trico", "croche", "indiano"][i % 3]}`}><div className="trama" /></div>
                    <span>{s}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="onde">
            <div>
              <h2>Onde encontrar</h2>
              <p>{END}<br />Aos domingos, na Praça Nossa Senhora Aparecida, na Feira de Arte e Cultura Moema.</p>
              {now && <strong className={now.aberto ? "selo sim" : "selo"}>{now.d === 0 ? "Hoje é dia de feira na praça" : now.aberto ? "Ateliê aberto agora" : "Ateliê fechado agora"}</strong>}
              <dl>
                {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                  <div key={d} className={now?.d === d ? "hoje" : ""}>
                    <dt>{DIAS[d]}{now?.d === d && " (hoje)"}</dt>
                    <dd>{d === 0 ? "Na praça" : d === 6 ? "8h às 14h" : "8h às 18h"}</dd>
                  </div>
                ))}
              </dl>
              <p>Avaliação 5,0 ★★★★★ (5 avaliações)</p>
              <a className="botao" href={ROTA}>Como chegar</a>
            </div>
            <iframe title="Mapa do ateliê" loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(END)}&z=16&output=embed`} />
          </section>

          <section className="fim">
            <h2>Sua peça, feita só pra você.</h2>
            <a className="botao" href={WA}>Chamar no WhatsApp</a>
          </section>
        </div>
      </main>
      <footer>
        <b>Lica Designer’s</b>
        <p>Ateliê de Costura, com Maria Aparecida</p>
        <p><a href={WA}>(11) 98339-2181</a> <a href="mailto:licadesigners@gmail.com">licadesigners@gmail.com</a> <a href="https://www.facebook.com/Licadesigner">Facebook</a></p>
      </footer>
      <nav className="barra">
        <a href={WA}>WhatsApp</a>
        <a href="tel:+5511983392181">Ligar</a>
        <a href={ROTA}>Como chegar</a>
      </nav>
    </div>
  );
}
