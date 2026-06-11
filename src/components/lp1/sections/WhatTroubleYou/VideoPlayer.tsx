"use client";

import { useState } from "react";
import Image from "next/image";

const VIDEO_ID = "fxBRZhmw_6o";

/**
 * Player de vídeo da seção "O que te trouxe até aqui...".
 *
 * Reproduz o comportamento do original (play-on-click):
 * - **Repouso:** no desktop roda um embed em autoplay/mudo/sem controles (preview),
 *   coberto por um overlay escuro com o botão de play; no mobile mostra a thumb
 *   estática. Barras pretas no topo/base dão o efeito letterbox.
 * - **Ao clicar em qualquer parte do vídeo** (botão de play no desktop / thumb no
 *   mobile): troca tudo pelo player real do YouTube — com **som e controles**
 *   (`autoplay=1&rel=0`).
 */
export function VideoPlayer() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative z-10 flex h-[181px] w-[310px] max-w-[1162px] items-center justify-center overflow-hidden md:h-[740px] md:w-full">
      {playing ? (
        // Player real (com som e controles), após o clique — igual ao original.
        <div className="z-10 flex aspect-video h-full w-full items-center justify-center">
          <iframe
            src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
            title="YouTube video player"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      ) : (
        <>
          {/* Preview: embed autoplay/mudo/sem controles, só no desktop. */}
          <iframe
            src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0&mute=1&controls=0`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; modestbranding; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="hidden h-full w-full md:block"
          />

          {/* Overlay clicável (div, igual ao original): escurecimento + botão de
              play no desktop / thumb no mobile. Clicar em qualquer parte do vídeo
              troca o preview pelo player real com som. */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setPlaying(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setPlaying(true);
              }
            }}
            aria-label="Reproduzir vídeo"
            className="absolute z-20 h-full w-full cursor-pointer"
          >
            <div className="absolute hidden h-full w-full items-center justify-center bg-black/50 md:flex">
              <Image
                src="/images/out25_play.svg"
                alt="Assistir ao vídeo"
                width={106}
                height={106}
              />
            </div>
            <Image
              src="/images/out25-bg-play.avif"
              alt="Assistir ao vídeo"
              width={310}
              height={181}
              className="absolute block h-full w-full object-cover md:hidden"
            />
          </div>

          {/* Barras pretas (letterbox) no topo e na base. */}
          <div className="absolute left-0 top-0 z-20 h-[23px] w-full bg-black md:h-[100px]" />
          <div className="absolute bottom-0 left-0 z-20 h-[23px] w-full bg-black md:h-[100px]" />
        </>
      )}
    </div>
  );
}
