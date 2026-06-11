import Image from "next/image";

import { contactCards, socialLinks } from "@/config/lp1/contacts";

/**
 * Seção Contatos Oficiais: à esquerda, badge + título "Confie apenas nesses
 * números", dois cards de atendimento (WhatsApp) com borda em gradiente e os
 * links de Instagram/Comunidade; à direita, o mockup do celular.
 */
export function Contacts() {
  return (
    <section
      id="contatos"
      className="flex flex-col items-center overflow-hidden bg-black"
    >
      <div className="mx-auto flex w-full max-w-[1520px] flex-col items-center justify-between gap-[42px] px-6 py-[42px] md:flex-row md:px-24 md:py-[92px]">
        {/* Coluna esquerda */}
        <div className="flex w-full max-w-[742px] flex-col gap-[34px]">
          {/* Cabeçalho */}
          <div className="flex flex-col gap-[20px] md:gap-[16px]">
            <div className="mx-auto inline-block max-w-[171px] rounded-[209px] border border-[#fafafa]/10 bg-[#fafafa]/5 px-4 py-1.5 text-center font-sans text-[12px] font-bold uppercase leading-[18px] tracking-[0.3px] md:mx-0">
              <span className="text-gradient-cta">Contatos oficiais</span>
            </div>
            <div className="flex flex-row-reverse items-center gap-[8px] md:flex-row">
              <h3 className="max-w-[351px] font-tomato text-[24px] font-bold leading-[115%] text-white md:text-[40px] md:leading-[46px]">
                Confie apenas nesses números
              </h3>
              <Image
                src="/images/out25-check-contacts.svg"
                alt=""
                aria-hidden
                width={36}
                height={35}
              />
            </div>
          </div>

          {/* Cards + redes */}
          <div className="flex flex-col gap-[16px] text-white md:grid md:grid-cols-2 md:gap-[24px]">
            {contactCards.map((card) => (
              <div key={card.title} className="relative w-full">
                <div className="relative z-10 m-px flex h-[calc(100%-2px)] flex-col gap-[9.77px] rounded-[7.33px] bg-[#0C0C0C] px-[16px] py-[12px] font-sans text-[16px] font-bold leading-[140%] md:gap-[20px] md:rounded-[12px]">
                  <span className="font-tomato text-[#D9D9D9]">
                    {card.title}
                  </span>
                  <span className="text-[14px] font-normal">
                    {card.description}
                  </span>
                  <a
                    href={card.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="text-[15px] text-[#D9D9D9] hover:text-gradient-cta md:underline">
                      {card.phone}
                    </span>
                  </a>
                </div>
                <div
                  className="absolute inset-0 rounded-[7.33px] md:rounded-[12px]"
                  style={{
                    background:
                      "linear-gradient(70deg, #F97F1C 0%, #FF052B 100%)",
                  }}
                />
              </div>
            ))}

            {/* Espaçador (alinhamento do grid no desktop) */}
            <div className="col-span-2 md:h-[31.5px]" />

            {/* Redes e comunidade */}
            <div className="flex w-full max-w-[359px] flex-col gap-[16px]">
              {socialLinks.map((social, i) => (
                <div key={social.label} className="flex flex-col gap-[16px]">
                  {i > 0 && <div className="h-px w-full bg-[#4D4D4D]" />}

                  {social.handle ? (
                    <div className="flex flex-row items-start gap-[17px]">
                      <Image
                        src={social.icon}
                        alt={social.label}
                        width={31}
                        height={31}
                      />
                      <div className="flex flex-col gap-[8px] text-[15px] leading-[140%]">
                        <span className="font-tomato text-white">
                          {social.label}
                        </span>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="font-sans text-[#D9D9D9] underline hover:text-gradient-cta">
                            {social.handle}
                          </span>
                        </a>
                      </div>
                    </div>
                  ) : (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-row items-center gap-[17px] font-tomato text-white underline hover:text-gradient-cta"
                    >
                      <Image
                        src={social.icon}
                        alt={social.label}
                        width={31}
                        height={31}
                      />
                      <span className="text-[15px] leading-[140%]">
                        {social.label}
                      </span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mockup do celular */}
        <Image
          src="/images/out25-mockup-contacts.webp"
          alt="Contatos Oficiais Ticto"
          width={601}
          height={861}
          className="m-auto h-auto w-[269px] md:m-0 md:w-[601px]"
        />
      </div>
    </section>
  );
}
