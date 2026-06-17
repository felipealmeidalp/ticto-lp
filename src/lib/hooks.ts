"use client";

import { useSyncExternalStore } from "react";

/**
 * Hooks de leitura de estado do ambiente do browser via `useSyncExternalStore`
 * — a forma idiomática (React 18+) de assinar uma fonte externa sem cair no
 * anti-padrão de `setState` dentro de `useEffect`. Todos são SSR-safe: o
 * snapshot de servidor é determinístico, então não há mismatch de hidratação.
 */

const TOUCH_QUERY = "(pointer: coarse)";

const subscribeTouch = (onChange: () => void) => {
  const mql = window.matchMedia(TOUCH_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
};

const getTouchSnapshot = () => window.matchMedia(TOUCH_QUERY).matches;
const getTouchServerSnapshot = () => false;

/**
 * `true` em dispositivos de toque (ponteiro grosseiro). No servidor (e antes da
 * hidratação) retorna `false`. Usado pelos embeds do YayForms p/ ligar o
 * `force-touch` só no mobile.
 */
export function useIsTouch() {
  return useSyncExternalStore(
    subscribeTouch,
    getTouchSnapshot,
    getTouchServerSnapshot,
  );
}

const emptySubscribe = () => () => {};

/**
 * `true` somente após a hidratação no client. Útil p/ adiar `createPortal` até
 * o `document` existir, sem o padrão `useEffect(() => setMounted(true), [])`.
 */
export function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
