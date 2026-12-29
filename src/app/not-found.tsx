import Link from "next/link";
import Petalas from "./Petalas";
import "./legal.css";

export default function NotFound() {
  return (
    <main className="perdida">
      <Petalas />
      <h1>Essa página se perdeu no fio.</h1>
      <Link className="botao" href="/">Voltar para o início</Link>
      <a className="secundario" href="https://wa.me/5511983392181" rel="noopener noreferrer">Chamar no WhatsApp</a>
    </main>
  );
}
