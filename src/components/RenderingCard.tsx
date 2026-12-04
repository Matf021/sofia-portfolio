
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import type { Rendering } from "@/data/renderings";

type Props = {
  rendering: Rendering;
  index: number;
  onOpen: (index: number) => void;
};

export default function RenderingCard({
  rendering,
  index,
  onOpen,
}: Props) {
  const isWide = rendering.layout === "wide";

  return (
    <article
      className={isWide ? "md:col-span-2" : "min-w-0"}
    >
      <ScrollReveal delay={(index % 2) * 110}>
        <button
          type="button"
          onClick={() => onOpen(index)}
          aria-label={`Ampliar: ${rendering.alt}`}
          className="group block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7AC60]"
        >
          <div className="relative overflow-hidden bg-[#242020]">
            <Image
              src={rendering.image}
              alt={rendering.alt}
              width={1920}
              height={1080}
              sizes={
                isWide
                  ? "(max-width: 1280px) 100vw, 1280px"
                  : "(max-width: 767px) 100vw, 50vw"
              }
              className="h-auto w-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025]"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 right-5 rounded-full border border-white/40 bg-black/60 px-4 py-2 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              Ampliar ↗
            </span>
          </div>
        </button>

        <div className="mt-4 flex items-start justify-between gap-4">
          <p className="text-sm text-white/70">
            {rendering.software}
          </p>

          <span className="text-xs tabular-nums text-[#C7AC60]">
            {String(index + 1).padStart(2, "0")} / 06
          </span>
        </div>
      </ScrollReveal>
    </article>
  );
}
