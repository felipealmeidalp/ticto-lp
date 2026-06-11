import Image from "next/image";

import { WhatsappIcon } from "@/components/ui";
import { footerOtherLinks } from "@/config/lp1/footer";

const COMMUNITY_HREF =
  "https://devzapp.com.br/api-engennier/campanha/api/redirect/6750a4647f73f300016e0f6c";
const COMERCIAL_HREF =
  "https://wa.me/5519920050596?text=Quero%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20Outlier%20XP";

/** Ícone do Instagram (contorno), usado na fileira social do footer. */
function InstagramIcon() {
  return (
    <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
      <title>Instagram</title>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.86709 3.87695H16.8761C19.3581 3.87695 21.3711 5.88895 21.3711 8.37295V17.382C21.3711 19.864 19.3591 21.877 16.8751 21.877H7.86709C5.38409 21.877 3.37109 19.865 3.37109 17.381V8.37295C3.37109 5.88995 5.38309 3.87695 7.86709 3.87695V3.87695Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.3201 7.58975C17.1341 7.59075 16.9831 7.74175 16.9831 7.92775C16.9831 8.11375 17.1351 8.26475 17.3211 8.26475C17.5071 8.26475 17.6581 8.11375 17.6581 7.92775C17.6591 7.74075 17.5071 7.58975 17.3201 7.58975"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.9167 10.3313C16.3226 11.7372 16.3226 14.0166 14.9167 15.4224C13.5108 16.8283 11.2314 16.8283 9.82554 15.4224C8.41965 14.0166 8.41965 11.7372 9.82554 10.3313C11.2314 8.92538 13.5108 8.92538 14.9167 10.3313"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Ícone do WhatsApp (contorno), usado na fileira social do footer. */
function WhatsappOutlineIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <title>Whatsapp</title>
      <path
        d="M6.62544 18.6542C7.95923 19.4382 9.51831 19.8888 11.1855 19.8888C16.1602 19.8888 20.1976 15.8514 20.1976 10.8768C20.1976 5.90214 16.1602 1.86475 11.1855 1.86475C6.21089 1.86475 2.17349 5.90214 2.17349 10.8768C2.17349 12.517 2.61511 14.058 3.38113 15.3828L2.17349 19.8888L6.62544 18.6542Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.6916 13.7339C15.6916 13.8961 15.6555 14.0673 15.5744 14.2295C15.4933 14.3918 15.3942 14.545 15.268 14.6892C15.0427 14.9325 14.7994 15.1127 14.529 15.2209C14.2587 15.338 13.9612 15.3921 13.6458 15.3921C13.1862 15.3921 12.6905 15.284 12.1769 15.0587C11.6542 14.8334 11.1405 14.5359 10.6268 14.1665C10.1041 13.7879 9.61745 13.3644 9.14883 12.9048C8.6802 12.4361 8.26568 11.9405 7.88717 11.4268C7.51768 10.9131 7.22024 10.3994 7.00396 9.88573C6.78767 9.37205 6.67953 8.8764 6.67953 8.40777C6.67953 8.10136 6.7336 7.80396 6.84175 7.5336C6.94989 7.25423 7.12113 7.0019 7.36446 6.77659C7.65284 6.48821 7.96825 6.35303 8.30169 6.35303C8.42786 6.35303 8.55406 6.38006 8.67122 6.43413C8.78837 6.4882 8.89649 6.56931 8.9776 6.68647L10.023 8.16443C10.1041 8.28159 10.1672 8.38072 10.2032 8.47986C10.2483 8.57899 10.2663 8.66911 10.2663 8.75923C10.2663 8.86737 10.2303 8.97553 10.1672 9.08368C10.1041 9.19182 10.023 9.29995 9.91488 9.4081L9.57242 9.76857C9.51835 9.82264 9.50031 9.87673 9.50031 9.94882C9.50031 9.98487 9.50934 10.0209 9.51835 10.057C9.53637 10.093 9.54537 10.1201 9.55438 10.1471C9.63549 10.3003 9.77965 10.4895 9.97792 10.7238C10.1852 10.9582 10.4015 11.2015 10.6358 11.4358C10.8792 11.6791 11.1135 11.8954 11.3568 12.1027C11.5911 12.301 11.7894 12.4362 11.9426 12.5173C11.9696 12.5263 11.9966 12.5443 12.0237 12.5533C12.0597 12.5713 12.0958 12.5713 12.1408 12.5713C12.2219 12.5713 12.276 12.5443 12.3301 12.4902L12.6726 12.1478C12.7897 12.0306 12.8979 11.9495 12.997 11.8954C13.1051 11.8323 13.2043 11.7963 13.3214 11.7963C13.4115 11.7963 13.5016 11.8143 13.6008 11.8594C13.6999 11.9044 13.8081 11.9585 13.9162 12.0396L15.4122 13.103C15.5294 13.1841 15.6104 13.2833 15.6645 13.3914C15.6645 13.4996 15.6916 13.6077 15.6916 13.7339Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

/**
 * Footer: 4 colunas (logo + social, comercial, suporte, outros) e a barra
 * inferior com copyright e termos. Telefones/e-mail em gradiente laranja→vermelho.
 */
export function Footer() {
  return (
    <footer className="bg-black py-[64px] text-white md:py-[92px]">
      <div className="mx-auto w-full max-w-[1520px] px-6 md:px-24">
        <div className="mb-[92px] flex flex-col justify-between gap-[42px] leading-[115%] md:flex-row md:gap-0 md:px-[4em]">
          {/* Coluna 1: logo + redes */}
          <div className="flex w-full max-w-[298px] flex-col items-center gap-[48px] border-b border-white/30 pb-[42px] md:items-baseline md:border-none md:pb-0">
            <a href="/" className="w-fit">
              <Image
                src="/images/brands/logo.svg"
                alt="Logo Outlier Experience"
                width={203}
                height={49}
                className="h-auto w-[196px] md:w-[203px]"
              />
            </a>
            <div className="flex gap-2">
              <a
                href="https://www.instagram.com/outlierxp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-primary"
              >
                <InstagramIcon />
              </a>
              <a
                href={COMMUNITY_HREF}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="transition-colors hover:text-primary"
              >
                <WhatsappOutlineIcon />
              </a>
            </div>
          </div>

          {/* Colunas 2-4 */}
          <div className="flex w-full max-w-[960px] flex-col gap-[45px] md:flex-row">
            {/* Comercial */}
            <div className="flex max-w-[271px] flex-col gap-[32px]">
              <div className="flex flex-col gap-[12px]">
                <span className="font-tomato text-[14px] font-bold">Fale com comercial</span>
                <span className="font-sans text-[15px]">
                  Atendimento para novas compras e esclarecimento de dúvidas sobre
                  o evento.
                </span>
              </div>
              <a
                href={COMERCIAL_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="flex max-w-[170px] flex-row gap-[7px] rounded-full border border-white px-[35.10px] py-[17.55px] text-[16px] font-bold transition-colors hover:border-[#FF7D12] hover:bg-gradient-cta"
              >
                Comercial
                <WhatsappIcon width={17} height={16} viewBox="0 0 19 18" />
              </a>
              <div className="flex flex-col gap-[8px]">
                <span className="font-tomato text-[13px]">WhatsApp</span>
                <span className="text-gradient-cta font-sans text-[16px] font-bold">
                  +55 (19) 9 2005-0596
                </span>
              </div>
            </div>

            {/* Suporte */}
            <div className="flex max-w-[271px] flex-col gap-[32px]">
              <div className="flex flex-col gap-[12px]">
                <span className="font-tomato text-[14px] font-bold">Fale com suporte</span>
                <span className="font-sans text-[15px]">
                  Atendimento exclusivo para participantes que já adquiriram o
                  ingresso.
                </span>
              </div>
              <div className="flex flex-col gap-[8px]">
                <span className="font-tomato text-[13px]">E-mail</span>
                <a
                  href="mailto:suporte@outlierxp.com.br"
                  className="text-gradient-cta font-sans text-[16px] font-bold"
                >
                  suporte@outlierxp.com.br
                </a>
              </div>
              <div className="flex flex-col gap-[8px]">
                <span className="font-tomato text-[13px]">WhatsApp</span>
                <span className="text-gradient-cta font-sans text-[16px] font-bold">
                  +55 (19) 9 9919-1510
                </span>
              </div>
            </div>

            {/* Outros */}
            <div className="flex max-w-[271px] flex-col gap-[32px]">
              <div className="flex flex-col gap-[12px]">
                <span className="font-tomato text-[14px] font-bold">Outros</span>
              </div>
              <div className="flex flex-col gap-[24px]">
                {footerOtherLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-row items-center gap-[8px] font-tomato text-[13px] hover:underline"
                  >
                    {link.label}
                    <Image
                      src="/images/out25-arrow-link.svg"
                      alt=""
                      aria-hidden
                      width={8}
                      height={5}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="mx-auto w-full max-w-[1520px] px-6 md:px-24">
        <div className="flex flex-col justify-between gap-2 border-t border-black/30 pb-14 pt-10 md:flex-row md:px-[4em]">
          <span className="text-left font-sans text-[12px] font-normal leading-[17.16px]">
            © 2025 - Ticto Tecnologia - Todos os direitos reservados. CNPJ sob nº
            28.618.386/0001-19.
          </span>
          <div className="flex items-center gap-2 text-[12px]">
            <a
              href="https://help.ticto.com.br/pt-br/category/sobre-a-ticto-103p7vt/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="underline">Termos de Uso e Política de Privacidade</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
