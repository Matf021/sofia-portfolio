
"use client";

import { useState } from "react";

import RenderingCard from "@/components/RenderingCard";
import RenderingLightbox from "@/components/RenderingLightbox";
import { renderings } from "@/data/renderings";

export default function RenderingGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(
    null
  );

  return (
    <>
      <div className="grid grid-cols-1 gap-x-8 gap-y-20 md:grid-cols-2 md:gap-y-28">
        {renderings.map((rendering, index) => (
          <RenderingCard
            key={rendering.id}
            rendering={rendering}
            index={index}
            onOpen={setActiveIndex}
          />
        ))}
      </div>

      {activeIndex !== null && (
        <RenderingLightbox
          renderings={renderings}
          activeIndex={activeIndex}
          onChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </>
  );
}
