export type FilmScene = {
  id: string;
  title: string;
  line: string;
  start: number;
  end: number;
  hero: string;
};

export type FilmAlternate = {
  label: string;
  url: string;
  note: string;
};

export type Film = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  videoUrl: string;
  zipUrl: string;
  duration: number;
  frames: number;
  width: number;
  height: number;
  fps: number;
  codec: string;
  sizeMB: number;
  scenes: FilmScene[];
  audio: {
    vo: string;
    sfx: string;
    music: string;
    musicCredit: string;
  };
  credits: string[];
  /** sidecar captions (SRT) when published */
  captions?: string;
  /** alternate masters (e.g. 16:9 paper-extension) */
  alternates?: FilmAlternate[];
};

/**
 * Film manifest — canonical per-film metadata/credits. No app consumes this in-repo;
 * the showcase site (when it exists) renders from here. Slug/file naming must match
 * public/film/<slug>/<slug>.mp4 (one directory per film).
 *
 * Reset: 1 Dec 2026 — every earlier project and published master (003, 004, 005)
 * was removed from the tree on the user's instruction; the rejected 005 cut is not
 * to be referenced, re-published or reused. A film is added back here only when it
 * passes LAW 14 (approved sheet + preview) and LAW 3 (numerically verified publish).
 */
export const films: Film[] = [];

export const featuredFilm = films[0];
