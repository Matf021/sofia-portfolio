
import type { CaseStudySlug } from "@/data/case-studies";

type ProjectTheme = {
  heroBackground: string;
  finalBackground: string;
  processBackground: string;
  accentText: string;
};

export const projectThemes = {
  "abrazo-de-lirio": {
    heroBackground: "bg-[#241915]",
    finalBackground: "bg-[#211915]",
    processBackground: "bg-[#E5DFD7]",
    accentText: "text-[#D6AE65]",
  },

  siestoteca: {
    heroBackground: "bg-[#35283F]",
    finalBackground: "bg-[#30243A]",
    processBackground: "bg-[#EBE4EF]",
    accentText: "text-[#D7B9EA]",
  },

  "nudos-y-lazos": {
    heroBackground: "bg-[#40342A]",
    finalBackground: "bg-[#30271F]",
    processBackground: "bg-[#E9E0D3]",
    accentText: "text-[#E0BA83]",
  },

  bluemetrics: {
    heroBackground: "bg-[#102B3A]",
    finalBackground: "bg-[#173B4B]",
    processBackground: "bg-[#DDE8EB]",
    accentText: "text-[#93CED4]",
  },

  toycycles: {
    heroBackground: "bg-[#633B48]",
    finalBackground: "bg-[#472D38]",
    processBackground: "bg-[#F0E4DB]",
    accentText: "text-[#F0B99B]",
  },

  "presencia-eterea": {
    heroBackground: "bg-[#291C1B]",
    finalBackground: "bg-[#1D1515]",
    processBackground: "bg-[#E7DED3]",
    accentText: "text-[#D99962]",
  },


} satisfies Record<CaseStudySlug, ProjectTheme>;
