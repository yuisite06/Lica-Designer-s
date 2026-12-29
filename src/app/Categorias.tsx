"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./categorias.css";

// nome, foto, frase, textura, foco da foto
const CATS = [
  ["Malhas de tricô e crochê", "crochet", "Ponto a ponto, o tempo vira roupa.", "croche", "55% 45%"],
  ["Roupas artesanais", "folhas", "Nenhuma peça igual à outra. A tua é só tua.", "trico", "62% 45%"],
  ["Estilo indiano", "indiano", "Cor, leveza e presença em cada fio.", "indiano", "60% 45%"],
  ["Malharia", "malharia", "Malha que abraça, feita pra durar.", "trico", "60% 45%"],
  ["Costura", "costura", "Corte preciso, acabamento de ateliê.", "croche", "55% 35%"],
  ["Reforma de roupas", "reforma", "Tua peça favorita, de volta pra vida.", "indiano", "62% 40%"],
];
const link = (c: string) => `https://wa.me/5511983392181?text=${encodeURIComponent(`Olá! Vi a categoria ${c} no site e quero encomendar uma peça.`)}`;

function inclinar(e: React.PointerEvent<HTMLElement>) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
  el.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
  el.classList.add("ativo");
}
function soltar(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--ry", "0deg");
  el.style.setProperty("--rx", "0deg");
  el.classList.remove("ativo");
}

export default function Categorias() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".cat").forEach((el) => {
        // refreshPriority negativo: calcula depois das seções presas acima
        const scroll = { trigger: el, start: "top bottom", end: "bottom top", scrub: true, refreshPriority: -1 };
        gsap.fromTo(el.querySelector(".camada"), { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { ...scroll } });
        gsap.fromTo(el.querySelector(".texto-cat"), { y: 90 }, { y: -90, ease: "none", scrollTrigger: { ...scroll } });
        const img = el.querySelector("img");
        if (img) gsap.fromTo(img, { scale: 1 }, { scale: 1.07, duration: 7, ease: "power1.out", scrollTrigger: { trigger: el, start: "top 80%", once: true, refreshPriority: -1 } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="cats">
      <header>
        <h2>Sob encomenda</h2>
        <p>Escolha por onde começar. Preço e prazo são combinados na conversa.</p>
      </header>
      {CATS.map(([nome, foto, frase, textura, foco], i) => (
        <article key={nome} className="cat">
          <figure onPointerMove={inclinar} onPointerDown={inclinar} onPointerLeave={soltar} onPointerUp={soltar} onPointerCancel={soltar}>
            <div className="quadro">
              <div className="camada">
                {foto ? <img src={`/galeria/${foto}.webp`} alt={`Peça da categoria ${nome}`} style={{ objectPosition: foco }} loading="lazy" draggable={false} /> : <div className={`padrao ${textura}`}><div className="trama" /></div>}
              </div>
              <div className="brilho" />
            </div>
          </figure>
          <div className="texto-cat">
            <b>{String(i + 1).padStart(2, "0")}</b>
            <h3>{nome}</h3>
            <div className={`faixa ${textura}`}><div className="trama" /></div>
            <p>{frase}</p>
            <ul><li>sob medida</li><li>feito à mão</li><li>encomenda no WhatsApp</li></ul>
            <a className="botao" href={link(nome)} rel="noopener noreferrer">Encomendar {nome.toLowerCase()}</a>
          </div>
        </article>
      ))}
    </section>
  );
}
