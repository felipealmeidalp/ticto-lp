"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "error";

/**
 * Toast da LP2-1 — fixo no rodapé (centralizado no mobile, à direita no desktop).
 * Visual on-brand com o tema escuro + acento teal (#5BBED9) da campanha Ebulição.
 * Some sozinho após `duration` ms; também dá pra fechar no X.
 */
export function Toast({
  variant = "success",
  title,
  message,
  onClose,
  duration = 4500,
}: {
  variant?: ToastVariant;
  title: string;
  message: string;
  onClose: () => void;
  duration?: number;
}) {
  useEffect(() => {
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);

  const accent = variant === "success" ? "#5BBED9" : "#FF5A6E";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 sm:inset-x-auto sm:right-6 sm:justify-end">
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "lp2-1-toast-in pointer-events-auto flex w-full max-w-[380px] items-center gap-3.5",
          "rounded-2xl border bg-[#0D0B1A]/95 px-5 py-4 backdrop-blur-md",
        )}
        style={{
          borderColor: `${accent}59`, // ~35% alpha
          boxShadow: `0 10px 40px ${accent}33`,
        }}
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: `${accent}26` }} // ~15% alpha
        >
          {variant === "success" ? (
            <CheckIcon color={accent} />
          ) : (
            <AlertIcon color={accent} />
          )}
        </span>

        <div className="flex-1">
          <p className="font-tomato text-[15px] font-bold leading-tight text-white">
            {title}
          </p>
          <p className="mt-0.5 font-sans text-[13px] leading-snug text-white/60">
            {message}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="shrink-0 text-white/40 transition-colors hover:text-white"
        >
          <CloseIcon />
        </button>
      </div>
    </div>
  );
}

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12.5l4.5 4.5L19 7"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AlertIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 8v5m0 3.5h.01"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
