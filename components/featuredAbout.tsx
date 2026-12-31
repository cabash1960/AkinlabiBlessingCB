import Image from "next/image";
import Link from "next/link";
import { CardsProps } from "@/lib/cardData";

const FACTS = [
  { label: "Class", value: "Frontend developer" },
  { label: "Side quest", value: "AI and animation educator" },
  { label: "Base", value: "Lagos, Nigeria" },
];

const STACK = ["React", "Next.js", "Vue.js", "Nuxt.js", "TypeScript"];

export default function FeaturedAbout({ item }: { item: CardsProps }) {
  return (
    <div className="relative grid h-full grid-cols-1 gap-4 py-8 sm:grid-cols-2">
      <div className="flex flex-col gap-4">
        <h2
          className="mt-6 w-fit px-[6px] py-[2px] font-mono text-4xl tracking-wide sm:text-6xl"
          style={{ backgroundColor: "var(--heading)", color: "var(--ink)" }}
        >
          Akinlabi Blessing
        </h2>

        <p>{item.description}</p>

        <dl className="grid gap-1 font-mono text-sm">
          {FACTS.map((f) => (
            <div key={f.label} className="flex gap-3">
              <dt className="w-24 text-[var(--muted)]">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="flex flex-wrap gap-2">
          {STACK.map((s) => (
            <li
              key={s}
              className="rounded-full border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
            >
              {s}
            </li>
          ))}
        </ul>

        <Link
          href="/about"
          className="mt-2 w-fit rounded-lg border border-[var(--border)] px-4 py-2 font-mono text-sm hover:text-[var(--accent)]"
        >
          See full profile →
        </Link>
      </div>

      <div
        className="relative mx-auto w-[360px] sm:absolute sm:right-[5%]  border-double border-3 border-[var(--border)] sm:top-0 sm:w-[420px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255, 122, 26, 0.35), transparent 60%)",
        }}
      >
        <Image
          src="https://res.cloudinary.com/dfsk9idjx/image/upload/v1798658679/Futuristic_Armored_Portrait_on_Transparency_r80spz.png"
          alt="Akinlabi Blessing wearing futuristic clothing"
          width={350}
          height={400}
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
