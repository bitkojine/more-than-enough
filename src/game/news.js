/* What's new, without ever stopping play. The version is always on screen
 * (a small badge under the gear). When the game has updated itself
 * (src/game/update.js) or comes back on a newer version, the badge plays a
 * short animation from the old number to the new one and keeps a dot until
 * the player looks. Tapping it opens the changelog: every release's notes,
 * newest first, with the ones they haven't seen yet marked new.
 *
 * Every release adds its version to NEWS (newest first) and its notes to the
 * release-notes dictionaries, src/i18n/news/en.js and lt.js, as
 * "news.<version>": what a player will notice, one thing per line, in plain
 * words. Only the player's language loads, and only with this panel, so they
 * never weigh on the first load. npm test fails when the current VERSION has none. */

import { t, has, addStrings, LANG, LANGUAGES } from '../i18n/i18n.js';
import { lazy } from './lazy.js';

// Only the language this page plays in: every release's notes in both
// languages were about 45 KB gz, loaded each time What's new opened.
let history;
export function loadNews() {
  return (history ||= lazy(`../i18n/news/${LANG}.js`).then(
    ({ default: notes }) =>
      addStrings(
        Object.fromEntries(Object.keys(LANGUAGES).map((c) => [c, c === LANG ? notes : {}]))
      ),
    (error) => {
      history = null; // the next look tries again
      throw error;
    }
  ));
}

export const NEWS = [
  '0.213.1',
  '0.213.0',
  '0.212.0',
  '0.211.0',
  '0.210.0',
  '0.209.0',
  '0.208.0',
  '0.207.0',
  '0.206.0',
  '0.205.1',
  '0.205.0',
  '0.204.0',
  '0.203.0',
  '0.202.0',
  '0.201.0',
  '0.200.1',
  '0.200.0',
  '0.199.0',
  '0.198.0',
  '0.197.1',
  '0.197.0',
  '0.196.0',
  '0.195.1',
  '0.195.0',
  '0.194.0',
  '0.193.9',
  '0.193.8',
  '0.193.7',
  '0.193.6',
  '0.193.5',
  '0.193.4',
  '0.193.3',
  '0.193.2',
  '0.193.1',
  '0.193.0',
  '0.192.0',
  '0.191.0',
  '0.190.1',
  '0.190.0',
  '0.189.1',
  '0.189.0',
  '0.188.1',
  '0.188.0',
  '0.187.0',
  '0.186.0',
  '0.185.1',
  '0.185.0',
  '0.184.1',
  '0.184.0',
  '0.183.1',
  '0.183.0',
  '0.182.3',
  '0.182.2',
  '0.182.1',
  '0.182.0',
  '0.181.14',
  '0.181.13',
  '0.181.12',
  '0.181.11',
  '0.181.10',
  '0.181.9',
  '0.181.8',
  '0.181.7',
  '0.181.6',
  '0.181.5',
  '0.181.4',
  '0.181.3',
  '0.181.2',
  '0.181.1',
  '0.181.0',
  '0.180.9',
  '0.180.8',
  '0.180.7',
  '0.180.6',
  '0.180.5',
  '0.180.4',
  '0.180.3',
  '0.180.2',
  '0.180.1',
  '0.180.0',
  '0.179.4',
  '0.179.3',
  '0.179.2',
  '0.179.1',
  '0.179.0',
  '0.178.0',
  '0.177.6',
  '0.177.5',
  '0.177.4',
  '0.177.3',
  '0.177.2',
  '0.177.1',
  '0.177.0',
  '0.176.1',
  '0.176.0',
  '0.175.0',
  '0.174.1',
  '0.174.0',
  '0.173.0',
  '0.172.0',
  '0.171.4',
  '0.171.3',
  '0.171.2',
  '0.171.1',
  '0.171.0',
  '0.170.2',
  '0.170.1',
  '0.170.0',
  '0.169.0',
  '0.168.0',
  '0.167.2',
  '0.167.1',
  '0.167.0',
  '0.166.1',
  '0.166.0',
  '0.165.0',
  '0.164.0',
  '0.163.0',
  '0.162.0',
  '0.161.0',
  '0.160.1',
  '0.160.0',
  '0.159.0',
  '0.158.0',
  '0.157.0',
  '0.156.3',
  '0.156.2',
  '0.156.1',
  '0.156.0',
  '0.155.3',
  '0.155.2',
  '0.155.1',
  '0.155.0',
  '0.154.0',
  '0.153.3',
  '0.153.2',
  '0.153.1',
  '0.153.0',
  '0.152.2',
  '0.152.1',
  '0.152.0',
  '0.151.1',
  '0.151.0',
  '0.150.1',
  '0.150.0',
  '0.149.0',
  '0.148.0',
  '0.147.0',
  '0.146.0',
  '0.145.0',
  '0.144.0',
  '0.143.2',
  '0.143.1',
  '0.143.0',
  '0.142.2',
  '0.142.1',
  '0.142.0',
  '0.141.0',
  '0.140.1',
  '0.140.0',
  '0.139.3',
  '0.139.2',
  '0.139.1',
  '0.139.0',
  '0.138.2',
  '0.138.1',
  '0.138.0',
  '0.137.0',
  '0.136.1',
  '0.136.0',
  '0.135.1',
  '0.135.0',
  '0.134.1',
  '0.134.0',
  '0.133.1',
  '0.133.0',
  '0.132.0',
  '0.131.8',
  '0.131.7',
  '0.131.6',
  '0.131.5',
  '0.131.4',
  '0.131.3',
  '0.131.2',
  '0.131.1',
  '0.131.0',
  '0.130.2',
  '0.130.1',
  '0.130.0',
  '0.129.0',
  '0.128.0',
  '0.127.2',
  '0.127.1',
  '0.127.0',
  '0.126.0',
  '0.125.0',
  '0.124.0',
  '0.123.0',
  '0.122.0',
  '0.121.2',
  '0.121.1',
  '0.121.0',
  '0.120.1',
  '0.120.0',
  '0.119.0',
  '0.118.0',
  '0.117.1',
  '0.117.0',
  '0.116.0',
  '0.115.0',
  '0.114.0',
  '0.113.1',
  '0.113.0',
  '0.112.0',
  '0.111.0',
  '0.110.1',
  '0.110.0',
  '0.109.0',
  '0.108.0',
  '0.107.0',
  '0.106.0',
  '0.105.1',
  '0.105.0',
  '0.104.1',
  '0.104.0',
  '0.103.2',
  '0.103.1',
  '0.103.0',
  '0.102.2',
  '0.102.1',
  '0.102.0',
  '0.101.2',
  '0.101.1',
  '0.101.0',
  '0.100.1',
  '0.100.0',
  '0.99.0',
  '0.98.0',
  '0.97.0',
  '0.96.0',
  '0.95.0',
  '0.94.0',
  '0.93.0',
  '0.92.0',
  '0.91.1',
  '0.91.0',
  '0.90.0',
  '0.89.0',
  '0.88.0',
  '0.87.0',
  '0.86.1',
  '0.86.0',
  '0.85.0',
  '0.84.0',
  '0.83.0',
  '0.82.2',
  '0.82.1',
  '0.82.0',
  '0.81.0',
  '0.80.2',
  '0.80.1',
  '0.80.0',
  '0.79.1',
  '0.79.0',
  '0.78.0',
  '0.77.1',
  '0.77.0',
  '0.76.0',
  '0.75.1',
  '0.75.0',
  '0.74.1',
  '0.74.0',
  '0.73.0',
  '0.72.2',
  '0.72.1',
  '0.72.0',
  '0.71.1',
  '0.71.0',
  '0.70.1',
  '0.70.0',
  '0.69.0',
  '0.68.0',
  '0.67.0',
  '0.66.0',
  '0.65.0',
  '0.64.0',
  '0.63.0',
  '0.62.0',
  '0.61.0',
  '0.60.2',
  '0.60.1',
  '0.60.0',
  '0.59.2',
  '0.59.1',
  '0.59.0',
  '0.58.0',
  '0.57.2',
  '0.57.1',
  '0.57.0',
  '0.56.1',
  '0.56.0',
  '0.55.0',
  '0.54.0'
];

// Where players share ideas with the developers.
export const IDEAS_URL = 'https://github.com/bitkojine/more-than-enough/issues';
// Every change in technical detail, for developers.
export const CHANGELOG_URL = 'https://github.com/bitkojine/more-than-enough/blob/main/CHANGELOG.md';

const RAN_STORE = 'mte.ranVersion'; // the version this browser last played
const SEEN_STORE = 'mte.newsSeen'; // the newest notes the player has looked at

// -1, 0 or 1, comparing two "major.minor.patch" versions.
export function compareVersions(a, b) {
  const pa = a.split('.').map(Number),
    pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] < pb[i] ? -1 : 1;
  return 0;
}

// The versions with notes after `from` up to `to`, newest first.
export function newsSince(from, to, news = NEWS) {
  return news.filter((v) => compareVersions(v, from) > 0 && compareVersions(v, to) <= 0);
}

const isVersion = (v) => typeof v === 'string' && /^\d+\.\d+\.\d+$/.test(v);
const read = (store, key) => {
  try {
    const v = store.getItem(key);
    return isVersion(v) ? v : null;
  } catch {
    return null;
  }
};
const write = (store, key, v) => {
  try {
    store.setItem(key, v);
  } catch {
    /* storage off: shown again next time */
  }
};
// Some private modes throw on merely touching localStorage.
const localStore = () => {
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
};

/* Where this start stands: `from` is the older version just left behind
 * (null when the version didn't change, or on a first ever start), and
 * `seen` the newest notes already looked at. `updatedFrom` is what the
 * updater noted before reloading this tab; `ran` the version this browser
 * last played. A first ever start has nothing new: a new player isn't
 * handed a hundred releases. */
export function newsState({ version, updatedFrom = null, ran = null, seen = null }) {
  const before =
    [updatedFrom, ran]
      .filter((v) => isVersion(v) && compareVersions(v, version) < 0)
      .sort(compareVersions)[0] || null;
  return { from: before, seen: isVersion(seen) ? seen : before || version };
}

export function createNews({
  badge,
  panel,
  version,
  updatedFrom = null,
  store = localStore(),
  openIdeas = () => window.open(IDEAS_URL, '_blank', 'noopener')
}) {
  const now = badge.querySelector('.now');
  const was = badge.querySelector('.was');
  const { from, seen: seenAtStart } = newsState({
    version,
    updatedFrom,
    ran: read(store, RAN_STORE),
    seen: read(store, SEEN_STORE)
  });
  let seen = seenAtStart;
  write(store, RAN_STORE, version);
  write(store, SEEN_STORE, seen);

  now.textContent = version;
  const unseen = () => newsSince(seen, version);
  function mark() {
    const fresh = unseen().length > 0;
    badge.classList.toggle('fresh', fresh);
    badge.setAttribute('aria-label', t(fresh ? 'news.badgeNew' : 'news.badge', { v: version }));
  }
  mark();

  // The old number rolls up and away, the new one rolls in and glows.
  function play() {
    if (!from) return;
    was.textContent = from;
    badge.classList.remove('rolling');
    void badge.offsetWidth; // restart the animation
    badge.classList.add('rolling');
  }
  badge.addEventListener('animationend', (e) => {
    if (e.animationName === 'ver-glow') badge.classList.remove('rolling');
  });

  // The whole changelog, newest first; what's new since they last looked
  // is marked. Looking at it counts as seen.
  async function render() {
    try {
      await loadNews();
    } catch (error) {
      // The notes stay unnamed until the next look; the versions still list.
      globalThis.MTE_FAULT?.(error, 'news/load');
    }
    const fresh = new Set(unseen());
    const ideas = document.createElement('button');
    ideas.type = 'button';
    ideas.className = 'setRow newsIdeas'; // i18n-ok: class names
    ideas.innerHTML = '<span></span><b aria-hidden="true">&#8599;</b>';
    ideas.firstChild.textContent = t('news.shareIdea');
    ideas.addEventListener('click', openIdeas);
    const sections = NEWS.filter((v) => compareVersions(v, version) <= 0).map((v) => {
      const section = document.createElement('section');
      if (fresh.has(v)) section.className = 'fresh';
      const head = document.createElement('h3');
      head.textContent = 'v' + v;
      if (v === version)
        head.append(
          ' ',
          Object.assign(document.createElement('small'), { textContent: t('news.playing') })
        );
      const items = document.createElement('ul');
      items.append(
        ...(has('news.' + v) ? t('news.' + v) : '')
          .split('\n')
          .filter(Boolean)
          .map((line) => {
            const li = document.createElement('li');
            li.textContent = line;
            return li;
          })
      );
      section.append(head, items);
      return section;
    });
    const full = document.createElement('a');
    full.className = 'setRow newsFull'; // i18n-ok: class names
    full.href = CHANGELOG_URL;
    full.target = '_blank';
    full.rel = 'noopener';
    full.innerHTML = '<span></span><b aria-hidden="true">&#8599;</b>';
    full.firstChild.textContent = t('news.full');
    const group = (row) =>
      Object.assign(document.createElement('div'), { className: 'setGroup' }).appendChild(row)
        .parentNode; // i18n-ok: a class name
    panel.replaceChildren(group(ideas), ...sections, group(full));
    panel.scrollTop = 0;
    seen = version;
    write(store, SEEN_STORE, seen);
    mark();
  }

  return {
    play,
    render,
    get fresh() {
      return unseen().length > 0;
    },
    from
  };
}
