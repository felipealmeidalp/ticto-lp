"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { lp2_1Form } from "@/config/lp2-1/form";
import { Toast, type ToastVariant } from "@/components/lp2-1/ui/Toast";
import { trackMetaEvent } from "@/tracking/trackMetaEvent";

/** Params da URL repassados ao CRM (rastreamento UTM/SCK/SRC do desafio). */
const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "sck",
  "src",
] as const;

type ToastState = { variant: ToastVariant; title: string; message: string };

/**
 * Card de cadastro da LP2-1 — formulário NATIVO (sem YayForms), replicado do
 * Figma "LPs 2025" (node 8304-77): card branco 488px, cantos 6px, com label +
 * título, os 5 campos (nome, CPF/CNPJ, e-mail, celular, "Já vende online?"),
 * botão "Começar agora", disclaimer e o selo "Seus dados estão seguros".
 *
 * Interações: máscara dinâmica de CPF/CNPJ, validação de e-mail e submit com
 * loading. No submit, POST em `/api/lp2-1/lead` com os campos + UTM/SCK/SRC
 * (lidos da URL) → mesmo fluxo do CRM da LP2. Em seguida dispara o evento `Lead`
 * da Meta (`trackMetaEvent`) com nome/e-mail/telefone — hasheados em SHA-256 no
 * server (CAPI) e empurrados no dataLayer pro GTM. Ao concluir, zera os campos e
 * abre um toast on-brand.
 */
export function FormCard({ className }: { className?: string }) {
  const [documento, setDocumento] = useState("");
  const [celular, setCelular] = useState("");
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const emailInvalid = emailTouched && email.length > 0 && !EMAIL_RE.test(email);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    // Gate do e-mail: precisa ser válido pra seguir.
    if (!EMAIL_RE.test(email)) {
      setEmailTouched(true);
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);

    // UTMs/SCK/SRC vêm direto da URL da página.
    const url = new URLSearchParams(window.location.search);
    const tracking = Object.fromEntries(
      TRACKING_PARAMS.map((k) => [k, url.get(k)]),
    );

    const body = {
      nome: data.get("nome"),
      documento: data.get("documento"),
      email: data.get("email"),
      celular: data.get("celular"),
      vendeOnline: data.get("vendeOnline"),
      ...tracking,
    };

    setLoading(true);
    try {
      const res = await fetch("/api/lp2-1/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      // Evento Lead da Meta: browser (Pixel via GTM) + CAPI server-side com o
      // MESMO event_id (dedupe). O /api/meta normaliza + HASHEIA (SHA-256) nome/
      // e-mail/telefone + geo. Dispara em paralelo (não bloqueia o toast).
      void trackMetaEvent("Lead", {
        fullName: String(data.get("nome") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("celular") ?? ""),
      });

      // Sucesso: zera os campos (controlados + nativos) e abre o toast.
      form.reset();
      setDocumento("");
      setCelular("");
      setEmail("");
      setEmailTouched(false);
      setToast({
        variant: "success",
        title: "Cadastro concluído!",
        message: "Recebemos seus dados. Em breve entraremos em contato.",
      });
    } catch {
      setToast({
        variant: "error",
        title: "Algo deu errado",
        message: "Não foi possível enviar agora. Tente novamente em instantes.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className={cn(
        "w-full max-w-[488px] shrink-0 rounded-[6px] bg-white px-6 py-8 sm:px-[43px] sm:py-10",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-[401px] flex-col gap-9">
        {/* cabeçalho */}
        <div className="flex flex-col gap-2">
          <span className="font-tomato text-[14px] font-bold uppercase tracking-[0.05em] text-[#5BBED9]">
            {lp2_1Form.label}
          </span>
          <h2 className="font-tomato text-[28px] font-normal leading-[1.25] text-[#0D0B1A] sm:text-[32px]">
            {lp2_1Form.title}
          </h2>
        </div>

        {/* bloco do form */}
        <div className="flex flex-col gap-[29px]">
          <form className="flex flex-col gap-6" noValidate onSubmit={handleSubmit}>
            <div className="flex flex-col gap-4">
              {lp2_1Form.fields.map((field) => {
                // CPF/CNPJ — máscara dinâmica (vira CNPJ ao passar de 11 dígitos)
                if (field.name === "documento") {
                  return (
                    <input
                      key={field.name}
                      name={field.name}
                      type="text"
                      inputMode="numeric"
                      placeholder={field.placeholder}
                      value={documento}
                      maxLength={18}
                      onChange={(e) => setDocumento(maskCpfCnpj(e.target.value))}
                      className={fieldClass}
                    />
                  );
                }

                // E-mail — validação de formato (borda vermelha + mensagem)
                if (field.name === "email") {
                  return (
                    <div key={field.name} className="flex flex-col gap-1.5">
                      <input
                        name={field.name}
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder={field.placeholder}
                        value={email}
                        aria-invalid={emailInvalid}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => setEmailTouched(true)}
                        className={cn(
                          fieldClass,
                          emailInvalid && "!border-red-500 !bg-white",
                        )}
                      />
                      {emailInvalid && (
                        <span className="px-[25px] font-sans text-[12px] leading-[1.3] text-red-500">
                          Digite um e-mail válido.
                        </span>
                      )}
                    </div>
                  );
                }

                // Celular — máscara (51)9556-7237 → (51)99556-7237 com o 9º dígito
                if (field.name === "celular") {
                  return (
                    <input
                      key={field.name}
                      name={field.name}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder={field.placeholder}
                      value={celular}
                      maxLength={15}
                      onChange={(e) => setCelular(maskPhone(e.target.value))}
                      className={fieldClass}
                    />
                  );
                }

                // demais campos (nome)
                return (
                  <input
                    key={field.name}
                    name={field.name}
                    type={field.type}
                    inputMode={field.inputMode}
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                    className={fieldClass}
                  />
                );
              })}

              <select
                name={lp2_1Form.select.name}
                defaultValue=""
                required
                aria-label={lp2_1Form.select.placeholder}
                className={cn(
                  fieldClass,
                  // setinha custom (chevron #5BBED9 do Figma) + reset do nativo
                  "cursor-pointer appearance-none bg-[length:12px_7px] bg-[right_25px_center] bg-no-repeat pr-12",
                  // placeholder cinza enquanto vazio (:invalid p/ a option disabled)
                  "[&:invalid]:text-[#6D6D6D]",
                )}
                style={{
                  backgroundImage: "url(/images/lp2-1/select-chevron.svg)",
                }}
              >
                <option value="" disabled hidden>
                  {lp2_1Form.select.placeholder}
                </option>
                {lp2_1Form.select.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="flex h-[52px] w-full items-center justify-center rounded-[66px] bg-[#5BBED9] px-[76px] font-tomato text-[14px] font-bold leading-[1.25] tracking-[-0.01em] text-[#F6F6F6] transition-colors hover:bg-[#4aabc6] disabled:cursor-not-allowed disabled:opacity-80"
              >
                {loading ? (
                  <span
                    className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    aria-label="Enviando…"
                  />
                ) : (
                  lp2_1Form.submitLabel
                )}
              </button>
            </div>

            <p className="font-tomato text-[14px] font-normal leading-[1.4] text-[#6E6E6E]">
              {lp2_1Form.disclaimer.before}
              <a href="#" className="underline">
                {lp2_1Form.disclaimer.link}
              </a>
              {lp2_1Form.disclaimer.after}
            </p>
          </form>

          {/* selo de segurança */}
          <div className="flex items-center gap-3.5">
            <img
              src="/images/lp2-1/shield-secure.svg"
              alt=""
              aria-hidden
              className="h-6 w-auto"
            />
            <span className="font-tomato text-[14px] font-normal leading-[18px] text-[#1E1C2D]">
              {lp2_1Form.secureLabel}
            </span>
          </div>
        </div>
      </div>

      {toast && (
        <Toast
          variant={toast.variant}
          title={toast.title}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

/** Regex de e-mail (simples e robusta: local@dominio.tld, sem espaços). */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Máscara dinâmica de documento: até 11 dígitos formata como **CPF**
 * (000.000.000-00); a partir do 12º dígito vira **CNPJ** (00.000.000/0000-00).
 * Ignora tudo que não for dígito e limita a 14 dígitos.
 */
function maskCpfCnpj(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 14);

  if (d.length <= 11) {
    // CPF — 000.000.000-00
    let out = d.slice(0, 3);
    if (d.length > 3) out += "." + d.slice(3, 6);
    if (d.length > 6) out += "." + d.slice(6, 9);
    if (d.length > 9) out += "-" + d.slice(9, 11);
    return out;
  }

  // CNPJ — 00.000.000/0000-00
  let out = d.slice(0, 2);
  out += "." + d.slice(2, 5);
  out += "." + d.slice(5, 8);
  out += "/" + d.slice(8, 12);
  if (d.length > 12) out += "-" + d.slice(12, 14);
  return out;
}

/**
 * Máscara de celular: `(DD) NNNN-NNNN` (10 dígitos) e, com o 9º dígito,
 * `(DD) NNNNN-NNNN` (11 dígitos). Espaço após o DDD. Limita a 11 dígitos.
 */
function maskPhone(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (!d) return "";
  if (d.length <= 2) return `(${d}`;

  const ddd = d.slice(0, 2);
  const rest = d.slice(2);
  // 11 dígitos (celular com o 9) → 5 antes do traço; senão → 4 (fixo/8 dígitos).
  const splitAt = d.length > 10 ? 5 : 4;
  if (rest.length <= splitAt) return `(${ddd}) ${rest}`;
  return `(${ddd}) ${rest.slice(0, splitAt)}-${rest.slice(splitAt)}`;
}

/**
 * Estilo base de input/select do Figma:
 * - vazio: fundo #F2F2F2, placeholder #6D6D6D, sem borda
 * - preenchido (`:not(:placeholder-shown)`): fundo branco + borda #D9D9D9
 * - foco: fundo branco + borda #5BBED9 (cor de marca)
 */
const fieldClass = cn(
  "w-full rounded-[66px] border border-transparent bg-[#F2F2F2] px-[25px] py-4",
  "font-tomato text-[14px] font-normal leading-[1.5] text-black placeholder:text-[#6D6D6D]",
  "outline-none transition-colors",
  "[&:not(:placeholder-shown)]:border-[#D9D9D9] [&:not(:placeholder-shown)]:bg-white",
  "focus:border-[#5BBED9] focus:bg-white",
);
