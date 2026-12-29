export interface SectionMeta {
  id: string;
  no: string;
  chapter: number;
  title: string;
  short: string;
  accent: string;
}

export const CHAPTERS = [
  { no: "I", name: "The Question", blurb: "Two kinds of darkness, one universe." },
  { no: "II", name: "The Great Emptiness", blurb: "Where matter is astonishingly scarce." },
  { no: "III", name: "The Abyss", blurb: "Where gravity is astonishingly powerful." },
  { no: "IV", name: "Two Mysteries, One Universe", blurb: "What both teach us about cosmology." },
];

export const SECTIONS: SectionMeta[] = [
  { id: "opening", no: "01", chapter: 0, title: "Holes in Space", short: "Opening", accent: "#83E8FF" },
  { id: "darkness", no: "02", chapter: 0, title: "Two Different Kinds of Darkness", short: "Two darknesses", accent: "#A98BFF" },
  { id: "universe", no: "03", chapter: 0, title: "Understanding the Universe", short: "Understanding", accent: "#6FB6FF" },
  { id: "voids", no: "04", chapter: 1, title: "What Are Cosmic Voids?", short: "Cosmic voids", accent: "#83E8FF" },
  { id: "web", no: "05", chapter: 1, title: "The Cosmic Web", short: "Cosmic web", accent: "#8AA2FF" },
  { id: "formation", no: "06", chapter: 1, title: "How Do Voids Form?", short: "Formation", accent: "#B08CFF" },
  { id: "matter-energy", no: "07", chapter: 1, title: "Dark Matter and Dark Energy", short: "Dark matter & energy", accent: "#9A72F5" },
  { id: "giants", no: "08", chapter: 1, title: "The Giants of Emptiness", short: "The giants", accent: "#83E8FF" },
  { id: "inside", no: "09", chapter: 1, title: "What Exists Inside a Void?", short: "Inside a void", accent: "#5FD6FF" },
  { id: "abyss-intro", no: "10", chapter: 2, title: "What Is a Black Hole?", short: "The abyss", accent: "#FFB27A" },
  { id: "birth", no: "11", chapter: 2, title: "How Are Black Holes Born?", short: "Birth", accent: "#FF9A6B" },
  { id: "anatomy", no: "12", chapter: 2, title: "Anatomy of a Black Hole", short: "Anatomy", accent: "#FFC16B" },
  { id: "lensing", no: "13", chapter: 2, title: "Gravitational Lensing", short: "Lensing", accent: "#FFD9A0" },
  { id: "horizon", no: "14", chapter: 2, title: "Near the Event Horizon", short: "The horizon", accent: "#FFB27A" },
  { id: "types", no: "15", chapter: 2, title: "The Different Types of Black Holes", short: "Types", accent: "#FF9A6B" },
  { id: "hawking", no: "16", chapter: 2, title: "Can Black Holes Die?", short: "Hawking radiation", accent: "#E0B7FF" },
  { id: "comparison", no: "17", chapter: 3, title: "Cosmic Voids vs Black Holes", short: "Comparison", accent: "#83E8FF" },
  { id: "teaching", no: "18", chapter: 3, title: "What Do They Teach Us?", short: "Open questions", accent: "#A58BFF" },
  { id: "final", no: "19", chapter: 3, title: "The Final Journey", short: "Final journey", accent: "#F5F7FF" },
  { id: "references", no: "20", chapter: 3, title: "References and Sources", short: "References", accent: "#83E8FF" },
];

/** Section index where Act III (The Abyss) begins. */
export const ABYSS_START = 9;
