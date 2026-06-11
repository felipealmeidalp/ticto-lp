import type { ReactNode } from "react";

/**
 * Perguntas frequentes (accordion da seção FAQ). As respostas são JSX porque
 * têm negritos, links e listas. Transcritas exatamente do original (incluindo
 * a pontuação dentro dos negritos).
 */
export interface FaqItem {
  question: string;
  answer: ReactNode;
}

export const faqItems: FaqItem[] = [
  {
    question: "Quando e onde será realizado o Outlier Experience 2025?",
    answer: (
      <>
        O Outlier Experience 2025 acontecerá nos dias{" "}
        <b>29 e 30 de setembro e 1 de outubro,</b> no <b>Teatro Bradesco</b>, um
        dos espaços mais emblemáticos de São Paulo, localizado no{" "}
        <b>
          Bourbon Shopping - R. Palestra Itália, 500 - 3° Piso - Perdizes, São
          Paulo.
        </b>
        <br />
        <br />
        Serão <b>três dias de imersão completa</b> em conteúdo de alto nível,
        conexões estratégicas e experiências que marcarão o futuro do marketing
        digital no Brasil.
      </>
    ),
  },
  {
    question: "Como funciona a garantia do Outlier Experience 2025?",
    answer: (
      <>
        Você pode solicitar o reembolso do seu ingresso em até{" "}
        <b>7 dias após a compra</b>, conforme previsto no Código de Defesa do
        Consumidor.
        <br />
        <br />
        No entanto, essa solicitação deve ser feita com pelo menos{" "}
        <b>48 horas de antecedência ao início do evento</b>.
        <br />
        <br />
        Após esse prazo, não será possível solicitar o reembolso,
        independentemente da data da compra.
      </>
    ),
  },
  {
    question: "Quais as formas de pagamento disponíveis?",
    answer: (
      <>
        As compras de ingresso são processadas com segurança pelo checkout da{" "}
        <b>Ticto.</b>
        <br />
        <br /> Você pode pagar utilizando{" "}
        <b>cartão de crédito, cartão de débito</b> ou <b>PIX,</b> de forma prática
        e rápida.
      </>
    ),
  },
  {
    question: "Quais os canais de comunicação e suporte do evento?",
    answer: (
      <>
        Para quem ainda não comprou, mas deseja acompanhar as atualizações da
        edição 2025 e fazer parte da lista de espera, disponibilizamos os
        seguintes canais:
        <br />
        <br />
        • <b>+55 (19) 9 2005-0596</b>: Atendimento para novas compras e
        esclarecimento de dúvidas sobre o evento
        <br />
        <br />• <b>Grupo oficial no WhatsApp</b>: Acesse o grupo e receba
        novidades em primeira mão —{" "}
        <a
          href="https://devzapp.com.br/api-engennier/campanha/api/redirect/6750a4647f73f300016e0f6c"
          target="_blank"
          rel="noopener noreferrer"
        >
          <b className="text-gradient-cta">Clique para entrar</b>
        </a>
        <br />
        <br />• <b>Instagram</b>: Siga o{" "}
        <a
          href="https://www.instagram.com/outlierxp"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 underline"
        >
          @outlierxp
        </a>{" "}
        para conteúdos, bastidores e atualizações importantes.
        <br />
        <br />
        Mas se você já garantiu seu ingresso, o Outlier XP oferece atendimento
        exclusivo via WhatsApp para dúvidas e suporte personalizado:
        <br />
        <br />
        <b>+55 (19) 9 9919-1510</b>
      </>
    ),
  },
  {
    question: "Quando receberei o ingresso e informações de credenciamento?",
    answer: (
      <>
        A confirmação da sua compra é enviada{" "}
        <b>imediatamente após o pagamento</b>.
        <br />
        <br />
        Já o <b>ingresso oficial</b> e as <b>instruções de credenciamento</b>{" "}
        serão disponibilizados mais próximo da data do evento, com envio previsto
        para <b>setembro de 2025</b>.
        <br />
        <br />
        Fique tranquilo — você será avisado por <b>e-mail</b> e nos{" "}
        <b>canais oficiais</b> assim que essas informações forem liberadas.
      </>
    ),
  },
  {
    question: "Posso realizar a troca de titularidade do ingresso?",
    answer: (
      <>
        Sim. A <b>troca de titularidade</b> pode ser feita até{" "}
        <b>30 dias antes do evento</b>.
        <br />
        <br />
        Você receberá, por e-mail, um <b>link de check-in</b> onde será possível
        alterar o nome do participante.
        <br />
        <br />
        Basta inserir os dados do novo titular no formulário indicado.
      </>
    ),
  },
  {
    question: "Posso adquirir ingressos para o Outlier XP fora do site oficial?",
    answer: (
      <>
        Os ingressos para o Outlier Experience 2025 são vendidos{" "}
        <b>exclusivamente</b> pelo <b>site do evento</b> ou pelo nossos{" "}
        <b>canais de comunicação oficiais</b> listados na página. Essa é a única
        forma segura de garantir sua participação, com todos os benefícios e
        garantias assegurados.
        <br />
        <br />
        <b>Evite fraudes —</b> não compre ingressos de terceiros ou em plataformas
        não autorizadas.
      </>
    ),
  },
  {
    question: "Como receber acesso ao bônus da edição 2024?",
    answer: (
      <>
        <p>
          Quem participou do Outlier XP 2024 nas categorias <b>Experience</b> ou{" "}
          <b>VIP</b>, ou adquiriu a gravação das palestras, já pode acessar todos
          os materiais da 1ª edição — incluindo cursos, bônus e conteúdos
          exclusivos.
        </p>
        <ol className="list-inside list-decimal pl-[10px]">
          <li>
            Visite o site:{" "}
            <a
              href="https://acesso.outlierxp.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              https://acesso.outlierxp.com.br
            </a>
          </li>
          <li>
            Faça login com os dados enviados para o{" "}
            <b>e-mail utilizado na compra do ingresso</b>
          </li>
        </ol>
        <p>
          Caso tenha dificuldades para acessar, entre em contato com o suporte da
          Ticto.
        </p>
      </>
    ),
  },
];
