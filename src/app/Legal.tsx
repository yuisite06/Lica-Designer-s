import Link from "next/link";
import "./legal.css";

export default function Legal({ titulo, secoes }: { titulo: string; secoes: [string, string][] }) {
  return (
    <main className="legal">
      <Link href="/">← Voltar para o início</Link>
      <h1>{titulo}</h1>
      <p>Atualizado em 29 de dezembro de 2026.</p>
      {secoes.map(([h, t]) => (
        <section key={h}><h2>{h}</h2><p>{t}</p></section>
      ))}
      <footer>
        Lica Designer’s, de Maria Aparecida. Alameda Iraé, 371, Moema, São Paulo/SP.<br />
        WhatsApp <a href="https://wa.me/5511983392181" rel="noopener noreferrer">(11) 98339-2181</a> · <a href="mailto:licadesigners@gmail.com">licadesigners@gmail.com</a>
      </footer>
    </main>
  );
}
