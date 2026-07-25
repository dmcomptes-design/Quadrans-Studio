export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-white font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center gap-8 px-16 py-32 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-white">
          S
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Sociio
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Bienvenue sur Sociio. Ce projet est parti.
        </p>
        <a
          href="#"
          className="flex h-12 items-center justify-center rounded-full bg-primary px-6 text-base font-medium text-white transition-colors hover:opacity-90"
        >
          Commencer
        </a>
      </main>
    </div>
  );
}
