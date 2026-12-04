
export type Rendering = {
  id: string;
  image: string;
  software: string;
  alt: string;
  layout: "wide" | "standard";
};

export const renderings: Rendering[] = [
  {
    id: "camera",
    image: "/images/renderizados/render-01.webp",
    software: "Renderizado con SolidWorks Visualize",
    alt: "Renderizado de una cámara Nikon desde diferentes ángulos",
    layout: "wide",
  },
  {
    id: "honey",
    image: "/images/renderizados/render-02.webp",
    software: "Renderizado con KeyShot",
    alt: "Renderizado de un envase de miel",
    layout: "standard",
  },
  {
    id: "tennis",
    image: "/images/renderizados/render-03.webp",
    software: "Renderizado con KeyShot",
    alt: "Renderizado de pelotas de tenis y raquetas",
    layout: "standard",
  },
  {
    id: "presencia",
    image: "/images/renderizados/render-04.webp",
    software: "Renderizado con KeyShot/Photoshop",
    alt: "Renderizado de la luminaria Presencia etérea",
    layout: "wide",
  },
  {
    id: "vespa",
    image: "/images/renderizados/render-05.webp",
    software: "Renderizado con Vray x Rhinoceros 3D",
    alt: "Renderizado de un espacio de exposición de Vespa",
    layout: "standard",
  },
  {
    id: "interior",
    image: "/images/renderizados/render-06.webp",
    software: "Renderizado con Vray x Rhinoceros 3D",
    alt: "Renderizado interior del sistema Nudos y lazos",
    layout: "standard",
  },
];
