import type { Lang } from '../i18n/lang.ts';

// The words around the information pages' own texts. Links are lowercase like the rest of the site's, headings are not.
export const LABELS: Record<Lang, {
  guides: string; updated: string; questions: string; moreGuides: string; moreFeatures: string; all: string; looks: string; closing: string;
  index: { title: string; description: string; h1: string; lede: string };
}> = {
  en: {
    guides: 'guides',
    updated: 'Updated',
    questions: 'Questions',
    moreGuides: 'More guides',
    moreFeatures: 'More about the app',
    all: 'all guides',
    looks: 'The looks',
    closing: 'try it on before it’s yours.',
    index: {
      title: 'What to wear and when: outfit guides · DressYou',
      description: 'Short, practical outfit guides: what to wear by temperature, to a wedding or an interview, what to pack for a week, and what goes with what.',
      h1: 'What to wear, and when',
      lede: 'Short guides that answer one question each: the weather, an occasion, a suitcase, or one item and what goes with it.',
    },
  },
  fr: {
    guides: 'guides',
    updated: 'Mis à jour le',
    questions: 'Questions',
    moreGuides: 'D’autres guides',
    moreFeatures: 'Plus sur l’app',
    all: 'tous les guides',
    looks: 'Les looks',
    closing: 'essaie-le avant qu’il soit à toi.',
    index: {
      title: 'Quoi porter et quand : les guides · DressYou',
      description: 'Des guides courts et pratiques : comment s’habiller selon la température, pour un mariage ou un entretien, quoi mettre dans sa valise et quoi porter avec quoi.',
      h1: 'Quoi porter, et quand',
      lede: 'Des guides courts qui répondent chacun à une question : la météo, une occasion, une valise, ou un vêtement et ce qui va avec.',
    },
  },
};
