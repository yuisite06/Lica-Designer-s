import type { Metadata } from "next";
import Legal from "../Legal";

export const metadata: Metadata = { title: "Política de Privacidade — Lica Designer's" };

export default function Page() {
  return <Legal titulo="Política de Privacidade" secoes={[
    ["Quem cuida dos seus dados", "Lica Designer’s — Ateliê de Costura, responsável Maria Aparecida."],
    ["O que recebemos", "O site não tem cadastro nem formulário. Recebemos seu nome, telefone e o que você escrever ou enviar (como medidas e fotos) só quando você chama no WhatsApp ou manda e-mail."],
    ["Para que usamos", "Para responder, combinar e entregar a sua encomenda. Guardamos pelo tempo necessário para o atendimento e para obrigações legais."],
    ["Compartilhamento", "Não vendemos seus dados. A conversa passa pelo serviço que você escolher usar, como o WhatsApp ou o e-mail, que têm políticas próprias."],
    ["Cookies e serviços de terceiros", "Não usamos ferramentas de análise nem pixel de publicidade. O mapa é do Google Maps, que pode usar cookies e registrar seu acesso quando ele é carregado. A hospedagem pode registrar dados técnicos, como o endereço IP, por segurança. Os links para Facebook, WhatsApp e rotas levam a sites de terceiros."],
    ["Seus direitos (LGPD)", "Você pode pedir para saber se temos dados seus, acessar, corrigir ou apagar, saber com quem foram compartilhados e retirar um consentimento. Também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD)."],
    ["Contato", "Para qualquer pedido sobre seus dados, escreva para licadesigners@gmail.com."],
  ]} />;
}
