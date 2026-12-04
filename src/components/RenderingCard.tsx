
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import type { Rendering } from "@/data/renderings";

type Props = {
  rendering: Rendering;
  index: number;
};

export default function RenderingCard({
  rendering,
  index,
}: Props) {
  const isWide = rendering.layout === "wide";

  return (
    <article
      className={
        isWide ? "md:col-span-2" : "min-w-0"
      }
    >
      <ScrollReveal delay={(index % 2) * 110}>
        <div className="group relative overflow-hidden bg-[#242020]">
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

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10"
          />
        </div>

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
