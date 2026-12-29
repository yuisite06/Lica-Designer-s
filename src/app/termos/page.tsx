import type { Metadata } from "next";
import Legal from "../Legal";

export const metadata: Metadata = { title: "Termos de Encomenda — Lica Designer's" };

export default function Page() {
  return <Legal titulo="Termos de Encomenda" secoes={[
    ["Preço e prazo", "São combinados na conversa, antes de começar. Vale o que for confirmado por escrito no WhatsApp."],
    ["Peça sob medida", "Cada peça é feita a partir das medidas, cores e detalhes combinados. Confira tudo antes de confirmar. Por ser artesanal, pode haver pequenas variações."],
    ["Sinal e pagamento", "O valor do sinal, quando houver, e a forma de pagamento são informados antes da produção."],
    ["Prazo de produção", "É informado junto com o orçamento. Se algo mudar, avisamos você."],
    ["Retirada e entrega", "A forma de retirada ou entrega, e qualquer custo, são combinados na conversa."],
    ["Trocas", "Peça feita sob medida é trocada ou ajustada em caso de defeito. Isso não reduz os direitos garantidos pelo Código de Defesa do Consumidor."],
    ["Reformas", "Toda reforma passa por avaliação da peça antes do orçamento e da aceitação do serviço."],
  ]} />;
}
