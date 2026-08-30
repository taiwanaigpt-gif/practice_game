import { MangoGame } from "@/components/MangoGame";
import { PrizeButton } from "@/components/PrizeButton";

export default function Home() {
  return (
    <div className="flex flex-1 bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-8 px-6 py-24 text-center">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            practice1 抽獎
          </h1>
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
            點擊按鈕，有 10% 機率中獎。
          </p>
        </div>
        <div className="flex flex-col items-center gap-4">
          <PrizeButton />
          <MangoGame />
        </div>
      </main>
    </div>
  );
}
