
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";
import type { Rendering } from "@/data/renderings";

type Props = {
  renderings: Rendering[];
  activeIndex: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

export default function RenderingLightbox({
  renderings,
  activeIndex,
  onChange,
  onClose,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const rendering = renderings[activeIndex];

  // Open the native modal once mounted.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  const previous = () => {
    onChange(
      (activeIndex - 1 + renderings.length) % renderings.length
    );
  };

  const next = () => {
    onChange(
      (activeIndex + 1) % renderings.length
    );
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLDialogElement>
  ) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  if (!rendering) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Visor de renderizados"
      onKeyDown={handleKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto h-[100dvh] max-h-none w-screen max-w-none border-0 bg-[#100E0E] p-0 text-white backdrop:bg-black/90"
    >
      <div className="flex h-full flex-col px-4 py-5 md:px-10">

        {/* HEADER */}
        <header className="flex shrink-0 items-center justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C7AC60]">
            Renderizado / Visor
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar visor"
            className="rounded-sm border border-white/20 px-4 py-2 text-sm transition-colors hover:border-[#C7AC60] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7AC60]"
          >
            Cerrar ×
          </button>
        </header>

        {/* IMAGE */}
        <div className="relative my-5 min-h-0 flex-1">
          <Image
            key={rendering.id}
            src={rendering.image}
            alt={rendering.alt}
            fill
            sizes="100vw"
            className="object-contain"
          />
        </div>

        {/* FOOTER */}
        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-white/15 pt-5">
          <button
            type="button"
            onClick={previous}
            aria-label="Imagen anterior"
            className="rounded-sm border border-white/20 px-4 py-3 transition-colors hover:border-[#C7AC60] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7AC60]"
          >
            ←
          </button>

          <div className="min-w-0 text-center">
            <p className="text-xs leading-relaxed text-white/75 md:text-sm">
              {rendering.software}
            </p>

            <p className="mt-1 text-xs tabular-nums text-[#C7AC60]">
              {String(activeIndex + 1).padStart(2, "0")}
              {" / "}
              {String(renderings.length).padStart(2, "0")}
            </p>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Imagen siguiente"
            className="rounded-sm border border-white/20 px-4 py-3 transition-colors hover:border-[#C7AC60] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7AC60]"
          >
            →
          </button>
        </footer>
      </div>
    </dialog>
  );
}
