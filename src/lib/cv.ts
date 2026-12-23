import { experience, projects, skills, type Bullet, type Entry } from '../data/cv';
import type { Role } from '../data/roles';

/** Earlier tags in the role's focus list weigh more. */
function score(bullet: Bullet, focus: Role['focus']): number {
  return bullet.tags.reduce((sum, tag) => {
    const i = focus.indexOf(tag);
    return i === -1 ? sum : sum + (focus.length - i);
  }, 0);
}

const byWeight = (x: Bullet, y: Bullet) => (y.weight ?? 0) - (x.weight ?? 0);

/** A tailored CV names its bullets (role.pick): those, in that order. Otherwise keep the most relevant
 *  bullets for this role, then show them strongest first. Never returns an empty list. */
function pick(entry: Entry, role: Role, limit: number): Entry {
  const ids = role.pick?.[entry.id];
  if (ids?.length) {
    const named = ids.map((id) => {
      const bullet = entry.bullets.find((b) => b.id === id);
      if (!bullet) throw new Error(`CV role "${role.slug}" picks bullet "${id}", which "${entry.id}" does not have.`);
      return bullet;
    });
    return { ...entry, bullets: named };
  }
  const ranked = entry.bullets
    .map((b) => ({ b, s: score(b, role.focus) }))
    .sort((x, y) => y.s - x.s || byWeight(x.b, y.b));
  const relevant = ranked.filter((r) => r.s > 0);
  const kept = (relevant.length ? relevant : ranked).slice(0, Math.max(1, limit));
  return { ...entry, bullets: kept.map((r) => r.b).sort(byWeight) };
}

/** Internal portfolio links carry the role, so analytics show which CV sent the visit. */
export function trackedHref(href: string, role: Role): string {
  if (!href.startsWith('/')) return href;
  const [path, hash] = href.split('#');
  return `${path}?ref=cv-${role.slug}${hash ? `#${hash}` : ''}`;
}

export function buildCv(role: Role) {
  const limitAt = (i: number) => role.bullets[Math.min(i, role.bullets.length - 1)];
  return {
    experience: experience.map((e, i) => pick(e, role, limitAt(i))),
    projects: projects.map((p) => pick(p, role, role.projectBullets)),
    skills: role.skills.map((id) => skills.find((s) => s.id === id)!),
  };
}
