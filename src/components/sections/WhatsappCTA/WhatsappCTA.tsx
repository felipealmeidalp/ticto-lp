import { Container, WhatsappIcon } from "@/components/ui";

const COMMUNITY_HREF =
  "https://devzapp.com.br/api-engennier/campanha/api/redirect/6750a4647f73f300016e0f6c";

/**
 * Seção Grupo WhatsApp / CTA final: fundo em gradiente preto → marrom escuro,
 * badge + título + botão "Entrar na comunidade", e uma fina linha em gradiente
 * laranja→vermelho na base (desktop) separando do footer.
 */
export function WhatsappCTA() {
  return (
    <section
      id="grupowhatsapp"
      className="flex flex-col items-center overflow-hidden bg-gradient-to-b from-black to-[#201206]"
    >
      <Container className="flex flex-col items-center justify-center py-[42px] md:py-[92px]">
        <div className="inline-block rounded-[209px] border border-[#fafafa]/10 bg-[#fafafa]/5 px-4 py-1.5 text-center font-sans text-[12px] font-bold uppercase leading-[18px] tracking-[0.3px]">
          <span className="text-gradient-cta">Grupo WhatsApp</span>
        </div>

        <h3 className="mb-[32px] mt-4 text-center font-tomato text-[20px] font-bold leading-[115%] text-white md:text-[40px] md:leading-[46px]">
          Não perca nenhuma novidade
        </h3>

        <a
          href={COMMUNITY_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full max-w-[300px]"
        >
          <button className="flex w-full flex-row items-center justify-center gap-[7px] rounded-full border-2 border-[#FF7D12] bg-gradient-cta px-4 py-4 font-tomato text-sm font-bold leading-tight text-white shadow-[0px_4px_7px_0px_rgba(0,0,0,0.10)] transition-colors hover:border-black hover:bg-white hover:bg-none hover:text-black md:px-6 md:text-lg md:leading-7">
            Entrar na comunidade
            <WhatsappIcon />
          </button>
        </a>
      </Container>

      {/* Linha em gradiente que separa do footer (desktop). */}
      <div
        className="hidden h-[3px] w-full md:block"
        style={{ backgroundImage: "linear-gradient(70deg, #F97A1C 0%, #FF062B 100%)" }}
      />
    </section>
  );
}
