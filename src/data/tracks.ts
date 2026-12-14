// Eén bron voor de twee Field Notes-reeksen, zodat homepage, index en detailpagina's gelijk blijven.
export const TRACKS = {
  ai: {
    title: 'AI in de praktijk & de klas',
    blurb: 'Eerlijke reflecties op bouwen met AI, en wat dat betekent voor leren programmeren.',
    tag: 'Spoor: AI',
  },
  klas: {
    title: 'Van praktijk naar klaslokaal',
    blurb: 'Verhalen en lessen uit mijn eerste jaren als docent, na de tech-industrie.',
    tag: 'Spoor: klas',
  },
} as const;
