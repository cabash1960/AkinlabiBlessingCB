import Link from "next/link";
import SnowFlake from "./snowFlake";

type Props = { title: string; children: React.ReactNode };

export default function SectionPage({ title, children }: Props) {
  return (
    <main className="relative min-h-screen">
      <SnowFlake />
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-16 sm:px-10">
        <Link
          href="/"
          className="font-mono text-xs text-[var(--muted)] hover:text-[var(--accent)]"
        >
          ← back
        </Link>
        <h1 className="mt-8 text-4xl font-semibold sm:text-6xl">{title}</h1>
        <div className="mt-10">{children}</div>
      </div>
    </main>
  );
}
