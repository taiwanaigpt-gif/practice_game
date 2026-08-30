"use client";

import { useState } from "react";

const prizeName = "中獎歐洲環島一日遊";
const couponCode = "EURO-DAY-2026";
const confettiPieces = [
  { left: "8%", delay: "0s", color: "bg-rose-400" },
  { left: "18%", delay: "0.25s", color: "bg-amber-300" },
  { left: "27%", delay: "0.1s", color: "bg-sky-400" },
  { left: "39%", delay: "0.35s", color: "bg-emerald-400" },
  { left: "48%", delay: "0.05s", color: "bg-fuchsia-400" },
  { left: "61%", delay: "0.3s", color: "bg-lime-300" },
  { left: "73%", delay: "0.15s", color: "bg-orange-400" },
  { left: "84%", delay: "0.4s", color: "bg-cyan-300" },
  { left: "93%", delay: "0.2s", color: "bg-violet-400" },
];

export function PrizeButton() {
  const [message, setMessage] = useState("點擊按鈕試試手氣");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copyMessage, setCopyMessage] = useState("複製優惠碼");

  function handleClick() {
    const isWinner = Math.random() < 0.1;

    if (isWinner) {
      setMessage(prizeName);
      setCopyMessage("複製優惠碼");
      setIsModalOpen(true);
      return;
    }

    setMessage("未中獎，再試一次");
  }

  async function handleCopyCoupon() {
    await navigator.clipboard.writeText(couponCode);
    setCopyMessage("已複製");
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        className="rounded-md bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus:ring-offset-black"
        type="button"
        onClick={handleClick}
      >
        抽獎
      </button>
      <p className="min-h-7 text-lg font-medium text-zinc-800 dark:text-zinc-100">
        {message}
      </p>

      {isModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-zinc-950/70 px-4 backdrop-blur-sm">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <span className="firework left-[18%] top-[22%]" />
            <span className="firework firework-delay left-[78%] top-[18%]" />
            <span className="firework firework-delay-long left-[68%] top-[76%]" />
            {confettiPieces.map((piece) => (
              <span
                className={`confetti-piece ${piece.color}`}
                key={`${piece.left}-${piece.delay}`}
                style={{ left: piece.left, animationDelay: piece.delay }}
              />
            ))}
          </div>

          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/30 bg-white text-left shadow-2xl dark:border-white/10 dark:bg-zinc-950"
            role="dialog"
            aria-modal="true"
            aria-labelledby="prize-title"
          >
            <div className="bg-[linear-gradient(135deg,#fff7ed,#ecfeff_52%,#fdf2f8)] px-6 py-7 dark:bg-[linear-gradient(135deg,#18181b,#083344_55%,#312e81)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="inline-flex rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-rose-600 shadow-sm dark:bg-white/10 dark:text-rose-200">
                    恭喜中獎
                  </p>
                  <h2
                    id="prize-title"
                    className="mt-4 text-3xl font-bold leading-tight text-zinc-950 dark:text-zinc-50"
                  >
                    歐洲環島一日遊
                  </h2>
                </div>
                <button
                  className="rounded-md bg-white/70 px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-white hover:text-zinc-950 dark:bg-white/10 dark:text-zinc-200 dark:hover:bg-white/20 dark:hover:text-white"
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="關閉彈窗"
                >
                  關閉
                </button>
              </div>

              <div className="mt-7 rounded-xl border border-white/70 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-black/25">
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                  你的獎品
                </p>
                <h2
                  className="mt-2 text-2xl font-semibold text-zinc-950 dark:text-zinc-50"
                >
                  {prizeName}
                </h2>
                <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                  使用下方優惠碼完成兌換。
                </p>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                優惠碼
              </p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <code className="flex-1 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 px-4 py-3 text-center text-lg font-bold tracking-wide text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50">
                  {couponCode}
                </code>
                <button
                  className="rounded-lg bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:ring-offset-2 dark:focus:ring-offset-zinc-950"
                  type="button"
                  onClick={handleCopyCoupon}
                >
                  {copyMessage}
                </button>
              </div>
              <button
                className="mt-5 w-full rounded-lg border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
                type="button"
                onClick={() => setIsModalOpen(false)}
              >
                完成
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
