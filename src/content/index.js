// Content the team edits through Pages CMS (see .pages.yml and
// docs/handoff-guide.md). The JSON files in this folder are the source of truth;
// these helpers stay forgiving so a half-filled entry can't break a page.
import newsData from './news.json';
import eventsData from './events.json';
import people from './people.json';
import photos from './photos.json';

/** Look up a photo by dotted path, e.g. "countries.kenya.students". */
export function getPhoto(slot) {
  const value = slot.split('.').reduce((node, key) => node?.[key], photos);
  return value || undefined;
}

/** A list of uploaded photos, e.g. a gallery. Always returns an array. */
export function getPhotoList(slot) {
  const value = slot.split('.').reduce((node, key) => node?.[key], photos);
  return (Array.isArray(value) ? value : []).filter(Boolean);
}

/** News, newest first (by the hidden sort date). */
export const newsItems = newsData
  .filter((n) => n?.title)
  .sort((a, b) => String(b.sortDate || '').localeCompare(String(a.sortDate || '')));

/** Events dated today or later, soonest first. Past events drop off on their own. */
export function upcomingEvents(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  return eventsData
    .filter((e) => e?.title && /^\d{4}-\d{2}-\d{2}/.test(e.date || '') && e.date.slice(0, 10) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => {
      const [year, month, day] = e.date.slice(0, 10).split('-').map(Number);
      return { ...e, day, month: new Date(year, month - 1, day).toLocaleString('en-US', { month: 'short' }) };
    });
}

const named = (list) => (list || []).filter((p) => p?.name);
const everyone = Object.values(people).flatMap(named);
// Someone listed in two places only needs their photo uploaded once.
const withPhoto = (p) => ({ ...p, title: p.title || '', photo: p.photo || everyone.find((o) => o.name === p.name && o.photo)?.photo });

export const board = named(people.board).map(withPhoto);
export const leadershipUnits = [
  { heading: 'GT Academy — Executive Leadership Team', people: people.executive },
  { heading: 'GT Academy — Leadership', people: people.academyLeadership },
  { heading: 'GT Institute for Sustainability & Social Mobility', people: people.institute },
  { heading: 'GT Foundation', people: people.foundation },
].map((u) => ({ ...u, people: named(u.people).map(withPhoto) }));
