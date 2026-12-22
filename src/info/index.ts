import { about } from './about.ts';
import { aiStylist } from './ai-stylist.ts';
import { digitalWardrobe } from './digital-wardrobe.ts';
import { interview } from './guides/interview.ts';
import { longSkirt } from './guides/long-skirt.ts';
import { oliveTrousers } from './guides/olive-trousers.ts';
import { packing } from './guides/packing.ts';
import { temperature } from './guides/temperature.ts';
import { wedding } from './guides/wedding.ts';
import { sizeRecommendation } from './size-recommendation.ts';
import type { InfoPage } from './types.ts';
import { virtualTryOn } from './virtual-try-on.ts';

// Adding a page here builds it in both languages and lists it in the sitemap, llms.txt and, for a guide, the guides page
// and its feed. Its French address goes in src/i18n/lang.ts, its picture descriptions in ./alt.ts.
export const FEATURES: InfoPage[] = [virtualTryOn, sizeRecommendation, digitalWardrobe, aiStylist];
export const GUIDES: InfoPage[] = [temperature, packing, wedding, interview, longSkirt, oliveTrousers];
export const PAGES: InfoPage[] = [...FEATURES, about, ...GUIDES];
