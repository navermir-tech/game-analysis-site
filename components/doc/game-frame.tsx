"use client";

import { ExternalLink, Hourglass, Maximize2, Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Block } from "@/lib/doc-parser";
import { palette, type Theme } from "@/components/theme-provider";

/**
 * 본문 안에서 바로 플레이하는 게임. 누르기 전에는 게임을 불러오지 않습니다.
 * 게임 파일은 public/games/<id>/index.html 이고 화면은 16:9 로 스스로 맞춥니다.
 * '화면 가득'은 같은 iframe 의 자리만 넓혀서, 하던 판이 끊기지 않습니다.
 */
export function GameFrame({ game, theme }: { game: Extract<Block, { type: "game" }>; theme: Theme }) {
  const p = palette(theme);
  const [playing, setPlaying] = useState(false);
  const [wide, setWide] = useState(false);
  const src = `/games/${game.id}/index.html`;

  useEffect(() => {
    if (!wide) return;
    const root = document.documentElement;
    root.classList.add("game-wide"); // 상단 메뉴를 숨기고 스크롤을 멈춥니다 (globals.css)
    return () => root.classList.remove("game-wide");
  }, [wide]);

  return (
    <section aria-label={`${game.title} 플레이`} className={`my-6 rounded-xl border overflow-hidden ${p.border} ${p.dark ? "bg-night" : "bg-day"}`}>
      <div className={wide ? "fixed inset-0 z-[90] bg-black" : "relative w-full aspect-video bg-night-media"}>
        {playing ? (
          <>
            <iframe src={src} title={`${game.title} 프로토타입`} allow="clipboard-write" className="absolute inset-0 w-full h-full border-0" />
            {wide && (
              <button
                type="button"
                onClick={() => setWide(false)}
                aria-label="화면 가득 닫기"
                className="absolute top-2 right-2 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/60 text-white border border-white/20 hover:bg-accent hover:text-night cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </>
        ) : game.ready ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${game.title} 플레이 시작`}
            className="group absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-3 cursor-pointer text-white"
          >
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent text-night transition-transform duration-200 group-hover:scale-110">
              <Play size={22} className="ml-0.5" fill="currentColor" />
            </span>
            <span className="text-base font-semibold">{game.title} 플레이</span>
            <span className="text-xs text-white/60">
              {game.device} · {game.time}
            </span>
          </button>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/70">
            <Hourglass size={24} aria-hidden="true" />
            <span className="text-base font-semibold text-white/80">{game.title} 프로토타입 제작 중</span>
            <span className="text-xs">완성되면 이 자리에서 바로 플레이할 수 있습니다</span>
          </div>
        )}
      </div>
      <div className={`px-4 py-3 border-t ${p.border}`}>
        <dl className="space-y-1">
          {game.tips.map((t) => (
            <div key={t.label + t.text} className={`text-xs leading-relaxed ${p.muted}`}>
              {t.label && <dt className={`inline font-semibold mr-1.5 ${p.text}`}>{t.label}</dt>}
              <dd className="inline">{t.text}</dd>
            </div>
          ))}
        </dl>
        {game.ready && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            <button
              type="button"
              onClick={() => {
                setPlaying(true);
                setWide(true);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline underline-offset-2 cursor-pointer"
            >
              <Maximize2 size={12} />
              화면 가득 플레이
            </button>
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline underline-offset-2"
            >
              <ExternalLink size={12} />
              새 창에서 열기
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
