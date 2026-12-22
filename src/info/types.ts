import type { ImageId } from '../data/site';
import type { Lang } from '../i18n/lang';

// The information pages (search plan D2, approved by the founder on 2026-10-30): one question per page, answered in its
// first lines, with its two languages written side by side. They are document pages, so they keep their capitals.

// A link inside a text is written [words](/path), with the path language-neutral.
export type Block =
  | string
  | { list: string[] }
  | { steps: [title: string, text: string][] }
  | { facts: [label: string, value: string][] }
  // `stack`: cells of prose, which phones show one under the other instead of side by side.
  | { table: { caption: string; head: string[]; rows: string[][]; stack?: true } };

export interface Section { h: string; body: Block[] }

export interface InfoCopy {
  title: string;         // the browser and search title, whole
  description: string;
  h1: string;
  answer: string;
  captions?: string[];   // one per look, outfit or item of the figure
  sections: Section[];
  faq: [question: string, answer: string][];
}

// What the page shows with its title: people wearing the looks, items beside the look they make, or items alone.
export type Figure = { looks: ImageId[] } | { items: ImageId[]; look: ImageId } | { items: ImageId[] };

export interface InfoPage {
  path: string;
  published: string;     // ISO dates. `updated` moves when the words do: it is shown, and search engines read it.
  updated: string;
  picture: ImageId;      // the page's card
  share: ImageId[];      // the pictures of its share image (scripts/og-image.mjs)
  figure: Figure;
  steps?: ImageId[][];   // what each of its steps shows: a person, an item, or an outfit laid out
  copy: Record<Lang, InfoCopy>;
}
