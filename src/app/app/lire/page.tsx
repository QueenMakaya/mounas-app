import type { Metadata } from 'next';
import LireClient from '@/components/app/lire/LireClient';
import { requireSession } from '@/lib/auth';
import { getActivitiesByFilters, getTodayActivity } from '@/lib/airtable';
import { readable, type ReadSentence } from '@/lib/lire-text';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Je lis avec Mounas | Les Mounas',
};

/**
 * « Lire »: reading whole sentences. The sentences come from the « Example
 * sentence » column of the words in Airtable; today's word gives the
 * sentence of the day. Too long or empty sentences are left out.
 */
export default async function LirePage() {
  await requireSession('/app/lire');
  const [today, all] = await Promise.all([getTodayActivity(), getActivitiesByFilters()]);

  const toSentence = (a: NonNullable<typeof today>): ReadSentence => ({
    id: a.id,
    text: a.exampleSentence.trim(),
    word: a.frenchWord,
    syllables: a.syllables,
  });

  const todaySentence =
    today && readable(today.exampleSentence) ? { ...toSentence(today), word: today.frenchWord, syllables: today.syllables } : null;
  const library = all
    .filter((a) => a.id !== today?.id && readable(a.exampleSentence))
    .sort((a, b) => a.id.localeCompare(b.id))
    .map(toSentence);

  return <LireClient today={todaySentence} library={library} />;
}
