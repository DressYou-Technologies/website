import { opensInFrench, readVerifiedLink } from '../lib/auth';
import { localize } from '../i18n/lang';
import { all } from '../motion/dom';

export function startVerified() {
  if (opensInFrench(document.documentElement.lang, location.search, navigator.languages)) {
    // replace, so Back skips the English page rather than landing on it and moving again.
    location.replace(localize('fr', location.pathname) + location.search);
    return;
  }
  // Every word is in the page, one hidden section per result: this only chooses which shows.
  const result = readVerifiedLink(location.search);
  for (const section of all(document, 'section[data-state]')) section.hidden = section.dataset.state !== result;
}
