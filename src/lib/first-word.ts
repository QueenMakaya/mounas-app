import { getActivitiesByFilters, getTodayActivity } from '@/lib/airtable';

/**
 * A word of this level: today's if it fits, else one that changes each day,
 * taken among the child's favourite themes when there are any.
 * Used at the end of /commencer and by the age buttons of /demo (server only).
 */
export async function firstWordFor(level: string, themes: string[] = []): Promise<string | null> {
  try {
    const today = await getTodayActivity();
    if (today?.difficulty === level && (themes.length === 0 || themes.includes(today.theme))) return today.id;
    const words = (await getActivitiesByFilters(undefined, level)).filter((a) => a.id && a.frenchWord);
    if (words.length === 0) return today?.id ?? null;
    const liked = words.filter((a) => themes.includes(a.theme));
    const pool = liked.length > 0 ? liked : words;
    if (liked.length === 0 && today?.difficulty === level) return today.id;
    const day = Math.floor(Date.now() / 86_400_000);
    return pool.sort((a, b) => a.id.localeCompare(b.id))[day % pool.length].id;
  } catch {
    return null;
  }
}
