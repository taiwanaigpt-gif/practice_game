"use client";

import { useEffect, useRef, useState } from "react";

type Mango = {
  id: number;
  x: number;
  y: number;
  speed: number;
};

const gameWidth = 360;
const gameHeight = 420;
const basketWidth = 86;
const basketY = 352;
const winScore = 30;

export function MangoGame() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [basketX, setBasketX] = useState((gameWidth - basketWidth) / 2);
  const [mangoes, setMangoes] = useState<Mango[]>([]);
  const nextMangoId = useRef(1);

  const hasWon = score > winScore;

  function resetGame() {
    setScore(0);
    setBasketX((gameWidth - basketWidth) / 2);
    setMangoes([]);
    nextMangoId.current = 1;
    setIsRunning(true);
  }

  function closeGame() {
    setIsOpen(false);
    setIsRunning(false);
  }

  function moveBasket(nextX: number) {
    setBasketX(Math.max(0, Math.min(gameWidth - basketWidth, nextX)));
  }

  function moveBasketFromPointer(clientX: number, currentTarget: HTMLDivElement) {
    const rect = currentTarget.getBoundingClientRect();
    const scale = gameWidth / rect.width;
    const pointerX = (clientX - rect.left) * scale;

    moveBasket(pointerX - basketWidth / 2);
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        moveBasket(basketX - 28);
      }

      if (event.key === "ArrowRight") {
        moveBasket(basketX + 28);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [basketX, isOpen]);

  useEffect(() => {
    if (!isRunning || hasWon) {
      return;
    }

    const interval = window.setInterval(() => {
      setMangoes((currentMangoes) => {
        const movedMangoes = currentMangoes
          .map((mango) => ({ ...mango, y: mango.y + mango.speed }))
          .filter((mango) => mango.y < gameHeight + 40);

        const caughtMangoes = movedMangoes.filter((mango) => {
          const mangoCenter = mango.x + 14;
          const basketCenter = basketX + basketWidth / 2;
          const isNearBasket = mango.y > basketY - 20 && mango.y < basketY + 36;

          return isNearBasket && Math.abs(mangoCenter - basketCenter) < basketWidth / 2;
        });

        if (caughtMangoes.length > 0) {
          setScore((currentScore) => currentScore + caughtMangoes.length * 5);
        }

        const remainingMangoes = movedMangoes.filter(
          (mango) => !caughtMangoes.some((caught) => caught.id === mango.id),
        );
        const shouldAddMango = Math.random() < 0.22;

        if (!shouldAddMango) {
          return remainingMangoes;
        }

        return [
          ...remainingMangoes,
          {
            id: nextMangoId.current++,
            x: Math.random() * (gameWidth - 28),
            y: -28,
            speed: 5 + Math.random() * 4,
          },
        ];
      });
    }, 55);

    return () => window.clearInterval(interval);
  }, [basketX, hasWon, isRunning]);

  return (
    <>
      <button
        className="rounded-md border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:bg-white dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
        type="button"
        onClick={() => {
          setIsOpen(true);
          resetGame();
        }}
      >
        玩接芒果小遊戲
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 px-4 backdrop-blur-sm">
          <div
            className="w-full max-w-md overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl dark:bg-zinc-950"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mango-game-title"
          >
            <div className="flex items-start justify-between gap-4 bg-[linear-gradient(135deg,#fef3c7,#dcfce7_55%,#e0f2fe)] px-5 py-4 dark:bg-[linear-gradient(135deg,#422006,#14532d_55%,#0c4a6e)]">
              <div>
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-100">
                  超過 30 分得獎
                </p>
                <h2
                  id="mango-game-title"
                  className="mt-1 text-2xl font-bold text-zinc-950 dark:text-white"
                >
                  接芒果小遊戲
                </h2>
              </div>
              <button
                className="rounded-md bg-white/70 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-white dark:bg-white/10 dark:text-zinc-100 dark:hover:bg-white/20"
                type="button"
                onClick={closeGame}
              >
                關閉
              </button>
            </div>

            <div className="p-5">
              <div className="mb-4 flex items-center justify-between text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                <span>分數：{score}</span>
                <span>目標：31 分</span>
              </div>

              <div
                className="relative mx-auto aspect-[6/7] w-full max-w-[360px] overflow-hidden rounded-xl border border-emerald-200 bg-[linear-gradient(180deg,#bae6fd,#dcfce7_70%,#bbf7d0)] shadow-inner dark:border-emerald-900 dark:bg-[linear-gradient(180deg,#0c4a6e,#14532d_70%,#166534)]"
                onMouseMove={(event) => moveBasketFromPointer(event.clientX, event.currentTarget)}
                onTouchMove={(event) =>
                  moveBasketFromPointer(event.touches[0].clientX, event.currentTarget)
                }
              >
                <div className="absolute inset-x-0 bottom-0 h-20 bg-emerald-500/25" />
                {mangoes.map((mango) => (
                  <div
                    className="absolute flex size-8 items-center justify-center rounded-full bg-amber-400 text-lg shadow-md"
                    key={mango.id}
                    style={{
                      left: `${(mango.x / gameWidth) * 100}%`,
                      top: `${(mango.y / gameHeight) * 100}%`,
                    }}
                  >
                    芒
                  </div>
                ))}
                <div
                  className="absolute bottom-9 h-9 rounded-b-2xl rounded-t-md border-4 border-amber-900 bg-amber-600 shadow-lg"
                  style={{
                    left: `${(basketX / gameWidth) * 100}%`,
                    width: `${(basketWidth / gameWidth) * 100}%`,
                  }}
                />

                {hasWon ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/85 px-5 text-center backdrop-blur-sm dark:bg-zinc-950/85">
                    <div>
                      <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">
                        挑戰成功
                      </p>
                      <p className="mt-2 text-3xl font-bold text-zinc-950 dark:text-white">
                        得到歐洲機票
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <button
                  className="rounded-lg border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  type="button"
                  onClick={() => moveBasket(basketX - 36)}
                >
                  左
                </button>
                <button
                  className="rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                  type="button"
                  onClick={resetGame}
                >
                  重玩
                </button>
                <button
                  className="rounded-lg border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  type="button"
                  onClick={() => moveBasket(basketX + 36)}
                >
                  右
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
