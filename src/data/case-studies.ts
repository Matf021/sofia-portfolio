
type CaseStudy = {
    title: string;
    category: string;
    period: string;
    collaborators: string[];

    introduction: string;
    challenge: string;

    referenceLabel: string;
    technicalReferences: string;

    geometry: string;
    processDetailHeading: string;
    construction: string;
    detailNotes: string[];

    techniques: string[];

    images: {
        hero: string;
        process: string;
        final: string;
    };

    finalProduct: string;
};

export const caseStudies = {
    "abrazo-de-lirio": {
        title: "Abrazo de lirio",
        category: "Luminaria de mesa",
        period: "2023-1",

        collaborators: [
            "Sofía Gutiérrez Bohórquez",
            "Mariana Pérez Ramos",
        ],

        introduction:
            "Observación y reinterpretación biomimética.",

        challenge:
            "Crear una luminaria inspirada en las estructuras de una especie botánica.",

        referenceLabel: "Referencias técnicas:",
        technicalReferences: "Empacar, guardar, contener.",

        geometry:
            "Superficies de revolución que unen y envuelven los ejes estructurales.",

        processDetailHeading: "Exploración geométrica",
        construction:
            "Vista de detalle, mecanismo de encaje a presión (MDF 3mm).",

        detailNotes: [
            "Vista superior, ángulo de las piezas.",
        ],

        techniques: [
            "Ilustración digital.",
            "Corte Láser.",
        ],

        images: {
            hero: "/images/projects/abrazo-de-lirio.png",
            process: "/images/projects/abrazo-de-lirio/process.webp",
            final: "/images/projects/abrazo-de-lirio/final.webp",
        },

        finalProduct:
            "Producto final: luminaria de mesa.",
    },

    siestoteca: {
        title: "Siestoteca",
        category: "Producto textil",
        period: "2024-2",

        collaborators: [
            "Sofía Gutiérrez Bohórquez",
            "Manuela Aldana",
            "Sara Guzmán",
        ],

        introduction:
            "Habitabilidad temporal en espacios compartidos.",

        challenge:
            "Desarrollar una solución que permita mejorar y resignificar la experiencia de descanso en espacios no destinados para ello.",

        referenceLabel: "Puntos de dolor:",
        technicalReferences:
            "Superficies incómodas, falta de espacios y privacidad",

        geometry:
            "Privacidad y comfort.",

        processDetailHeading: "Exploración textil 1:5.",
        construction:
            "Un solo sistema de broches con múltiples acomodaciones.",

        detailNotes: [
            "Complementos para una experiencia de descanso; antifaz, bruma de lavanda y manual de uso (incluye playlist).",
            "Portabilidad.",
        ],

        techniques: [
            "Investigación centrada en el usuario.",
            "Ilustración digital.",
            "Prueba de resistencia textil.",
            "Diseño de patronaje.",
            "Planimetria CAD",
        ],

        images: {
            hero: "/images/projects/siestoteca.png",
            process: "/images/projects/siestoteca/process.webp",
            final: "/images/projects/siestoteca/final.webp",
        },

        finalProduct: "Producto final: artículo textil.",
    },


    "nudos-y-lazos": {
        title: "Nudos y lazos",
        category: "Mobiliario doméstico",
        period: "2023-1",

        collaborators: [
            "Sofía Gutiérrez Bohórquez",
            "Mariana Pérez Ramos",
        ],

        introduction:
            "Convivencia multiespecie en espacios reducidos.",

        challenge:
            "Desarrollar un sistema de mobiliario multifuncional que optimice el espacio doméstico y mejore la convivencia entre personas y mascotas.",

        referenceLabel: "Puntos de dolor:",
        technicalReferences:
            "Menos espacio habitacional para más integrantes",

        geometry:
            "Se triplican el número de acomodaciones del sistema.",

        processDetailHeading: "Principios claves del sistema:",

        construction:
            "2+ acomodaciones. Permitir almacenamiento. Cojinería extraíble. Asegurar espacio para 1 mascota.",

        detailNotes: [
            "Actores cruciales (mordidas, rasguños, pelaje y fluidos, entre otras).",
            "Pino cepillado, tela antifuídos, hilo náutico.",
        ],

        techniques: [
            "Investigación centrada en el usuario.",
            "Ilustración digital y modelado 3D.",
            "Pruebas de resistencia mecánica.",
            "Diseño de patronaje.",
            "Planimetria CAD.",
            "Ensamblaje total del sistema.",
        ],

        images: {
            hero: "/images/projects/nudos-y-lazos.png",
            process: "/images/projects/nudos-y-lazos/process.webp",
            final: "/images/projects/nudos-y-lazos/final.webp",
        },

        finalProduct:
            "Producto final: sistema de mobiliario doméstico.",
    },


    bluemetrics: {
        title: "BlueMetrics",
        category: "Monitor oceanográfico",
        period: "2025-2",

        collaborators: [
            "Sofía Gutiérrez Bohórquez",
        ],

        introduction:
            "Barreras tecnológicas en el monitoreo oceánico.",

        challenge:
            "Desarrollar una solución portátil y accesible para el monitoreo de variables marinas en contextos costeros.",

        referenceLabel: "Puntos de dolor:",
        technicalReferences:
            "Costos, accesibilidad en campo, información dispersa.",

        geometry:
            "Exploración morfológica: metodología ideación 16.",

        processDetailHeading: "Experimentación tridimensional.",

        construction:
            "Morfología potencial.",

        detailNotes: [
            "Hardware",
            "Control de:",
            "pH",
            "Temperatura",
            "Salinidad",
            "Software",
        ],

        techniques: [
            "Ilustración digital y modelado 3D",
            "Programación en C++ / Sensórica electroquímica.",
            "Diseño de interfaes (UI/UX)",
            "Planimetría CAD.",
        ],

        images: {
            hero: "/images/projects/bluemetrics.png",
            process: "/images/projects/bluemetrics/process.webp",
            final: "/images/projects/bluemetrics/final.webp",
        },

        finalProduct:
            "Producto final: sistema portátil de monitoreo marino.",
    },

    toycycles: {
        title: "ToyCycles",
        category: "Juguetes sostenibles",
        period: "2026-1",

        collaborators: [
            "Sofía Gutiérrez Bohórquez",
        ],

        introduction:
            "Resignificación del residuo a través del juego.",

        challenge:
            "Crear un sistema de juguetes modulares a partir de PET reciclado para la estimulación temprana.",

        referenceLabel: "Puntos de dolor:",
        technicalReferences:
            "Acumulación de residuos plásticos, vulnerabilidad social y herramientas de desarrollo infantil.",

        geometry:
            "Exploración morfológica, principio de ensamble macho y hembra.",

        processDetailHeading: "Exploración morfológica",

        construction:
            "Cada figura cuenta con una textura táctil asociada a la geometría principal.",

        detailNotes: [
            "Estudio de ángulos para moldes.",
            "Geometrías:",
            "Estrella de 5 puntas, triángulo, octágono, cilindro, elipse, paralelepípedo y esfera.",
            "Pruebas de resistencia.",
            "Molde y material pre quema.",
        ],

        techniques: [
            "Modelado 3D.",
            "Investigación multidisciplinar centrada en el usuario.",
            "Tratamiento de material sostenible.",
            "Estudios de resistencia mecánica.",
            "Planimetría CAD.",
        ],

        images: {
            hero: "/images/projects/toycycles.png",
            process: "/images/projects/toycycles/process.webp",
            final: "/images/projects/toycycles/final.webp",
        },

        finalProduct:
            "Producto final: sistema de juguetes de estimulación temprana, fabricados 100% a partir de PET reciclado.",
    },

    "presencia-eterea": {
        title: "Presencia etérea",
        category: "Luminaria de pared",
        period: "2026-2",

        collaborators: [
            "Sofía Gutiérrez Bohórquez",
        ],

        introduction:
            "Reinterpretación del fuego y su narrativa.",

        challenge:
            "Desarrollar una luminaria mural que trascienda su función lumínica mediante una identidad propia y materialidad artesanal.",

        referenceLabel: "Requerimientos comerciales:",
        technicalReferences:
            "Debe ser el primer producto de línea de la empresa.",

        geometry:
            "Experimentación geométrica a partir del comportamiento del humo.",

        processDetailHeading: "5 capas:",

        construction:
            "Acero inoxidable, teka, vidrio catedral, vidrio semiopalino, acero corten.",

        detailNotes: [
            "Capas con diferentes formas y texturas para jugar con el paso de la luz.",
            "Sistema de montaje a pared, mecanismo Poka Yoke.",
        ],

        techniques: [
            "Ilustración digital y modelado 3D.",
            "Fabricación de placas en mecánica de precisión.",
            "Trabajo multidisciplinar con artesanos locales.",
            "Validación lumínica.",
            "Planimetría CAD.",
            "Animación de producto.",
            "Diseño CMF.",
        ],

        images: {
            hero: "/images/projects/presencia-eterea.png",
            process: "/images/projects/presencia-eterea/process.webp",
            final: "/images/projects/presencia-eterea/final.webp",
        },

        finalProduct:
            "Producto final: luminaria de pared.",
    },


} satisfies Record<string, CaseStudy>;

export type CaseStudySlug = keyof typeof caseStudies;
