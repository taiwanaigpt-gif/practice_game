import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
          practice1
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          <Link className="transition-colors hover:text-zinc-950 dark:hover:text-white" href="/">
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}
