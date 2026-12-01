'use client';

import { useEffect, useState } from 'react';
import BackButton from '@/components/app/BackButton';
import SyllableWord, { SYLLABLE_COLORS } from '@/components/app/SyllableWord';
import BookIcon from '@/components/app/lire/BookIcon';
import SentenceSlider from '@/components/app/lire/SentenceSlider';
import { useChildMode } from '@/lib/child-mode';
import {
  addBookSentence,
  markWordFound,
  MAX_BOOK_SENTENCES,
  removeBookSentence,
  useBook,
  useWordFound,
} from '@/lib/lire';
import { readable, tokenize, type ReadSentence } from '@/lib/lire-text';

type Screen = 'hub' | 'jour' | 'phrases' | 'livre';

/**
 * « Lire » (/app/lire): reading sentences, a step after the word of the day.
 *
 * - La phrase du jour: the « Example sentence » of today's word.
 * - D'autres phrases: the sentences of the other words, one at a time.
 * - Mon livre: the parent types a sentence from tonight's book and the child
 *   reads it here with the same bar, then in the real book.
 *
 * Kept as simple as one screen per thing: one sentence, one bar, one bravo.
 */
export default function LireClient({
  today,
  library,
}: {
  today: (ReadSentence & { word: string; syllables: string }) | null;
  library: ReadSentence[];
}) {
  const [screen, setScreen] = useState<Screen>('hub');
  const back = () => setScreen('hub');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [screen]);

  return (
    <main className="flex-1 bg-cream font-body">
      <div className="mx-auto max-w-2xl px-4 pb-16 pt-4 sm:px-6 sm:pt-6">
        <div className="flex items-center justify-between gap-3">
          {screen === 'hub' ? (
            <BackButton />
          ) : (
            <button type="button" onClick={back} className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-bold text-ink hover:bg-ink/5">
              ← Lire
            </button>
          )}
          <h1 className="flex items-center gap-2 font-display text-xl font-bold text-ink sm:text-2xl">
            <BookIcon className="h-8 w-8" /> Je lis
          </h1>
        </div>

        {screen === 'hub' && <Hub today={today} count={library.length} open={setScreen} />}
        {screen === 'jour' && today && <Reader title="La phrase du jour" sentence={today} next={library.length ? () => setScreen('phrases') : undefined} nextLabel="D’autres phrases" />}
        {screen === 'phrases' && <Phrases library={library} />}
        {screen === 'livre' && <Livre today={today} />}
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------- hub */

function Hub({ today, count, open }: { today: (ReadSentence & { word: string; syllables: string }) | null; count: number; open: (s: Screen) => void }) {
  return (
    <div className="mt-4">
      {today ? (
        <button
          type="button"
          onClick={() => open('jour')}
          className="block w-full overflow-hidden rounded-[28px] bg-white text-center shadow-[0_14px_44px_-14px_rgba(91,31,140,0.35)] ring-1 ring-ink/5"
        >
          <div className="h-2 bg-gradient-to-r from-mred via-mamber to-mteal" />
          <div className="p-6 sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-mpurple">La phrase du jour</p>
            <p className="mt-4 font-read text-3xl font-bold leading-snug text-ink/35 sm:text-4xl">
              {tokenize(today.text, today.word, today.syllables).map((t, i) => (
                <span key={i}>
                  {i > 0 && ' '}
                  {t.key ? (
                    <>
                      {t.key.before}
                      {t.key.slices.map((sl, j) => (
                        <span key={j} style={{ color: SYLLABLE_COLORS[j % SYLLABLE_COLORS.length] }}>
                          {sl}
                        </span>
                      ))}
                      {t.key.after}
                    </>
                  ) : (
                    t.show
                  )}
                </span>
              ))}
            </p>
            <span className="mt-6 flex min-h-14 items-center justify-center rounded-full bg-mred px-6 text-lg font-extrabold text-cream shadow-lg">
              Lire la phrase <span aria-hidden="true" className="ml-2">→</span>
            </span>
          </div>
        </button>
      ) : (
        <div className="rounded-[28px] bg-white p-6 text-center ring-1 ring-ink/5">
          <p className="font-display text-xl font-bold text-ink">Pas de phrase du jour aujourd’hui</p>
          <p className="mt-1 text-ink-soft">Lis une autre phrase, ou une phrase de ton livre.</p>
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3">
        {count > 0 && (
          <Tile onClick={() => open('phrases')} tint="#F1E9F8" icon="💬" title="D’autres phrases" text={`${count} phrases à lire`} />
        )}
        <Tile onClick={() => open('livre')} tint="#FEF3E2" icon={<BookIcon className="h-9 w-9" />} title="Mon livre" text="Une phrase du livre du soir" />
      </div>

      {today && <Hunt word={today.word} syllables={today.syllables} />}
    </div>
  );
}

function Tile({ onClick, tint, icon, title, text }: { onClick: () => void; tint: string; icon: React.ReactNode; title: string; text: string }) {
  return (
    <button type="button" onClick={onClick} className="flex flex-col items-center gap-2 rounded-3xl bg-white p-4 text-center ring-1 ring-ink/5 transition-colors hover:bg-sand">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl" style={{ backgroundColor: tint }} aria-hidden="true">
        {icon}
      </span>
      <span className="font-extrabold text-ink">{title}</span>
      <span className="text-sm leading-snug text-ink-soft">{text}</span>
    </button>
  );
}

/** « Ce soir, dans ton livre »: find today's word in the bedtime story. */
function Hunt({ word, syllables }: { word: string; syllables: string }) {
  const found = useWordFound(word);
  return (
    <section className="mt-4 rounded-3xl bg-mpurple p-5 text-cream">
      <h2 className="font-display text-lg font-bold text-mamber">Ce soir, dans ton livre</h2>
      <p className="mt-1 leading-relaxed">
        Cherchez ensemble le mot{' '}
        <span className="rounded-lg bg-cream px-2 py-0.5 font-read font-bold">
          <SyllableWord word={word} syllables={syllables} />
        </span>{' '}
        dans l’histoire du soir. Le doigt glisse sous la ligne, comme ici.
      </p>
      {found ? (
        <p className="animate-pop mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-mamber px-5 font-extrabold text-ink">⭐ Trouvé ce soir, bravo !</p>
      ) : (
        <button
          type="button"
          onClick={() => markWordFound(word)}
          className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full bg-cream px-5 font-extrabold text-mpurple active:scale-[0.98]"
        >
          On l’a trouvé !
        </button>
      )}
    </section>
  );
}

/* ----------------------------------------------------------------- reader */

function Reader({ title, sentence, next, nextLabel }: { title: string; sentence: ReadSentence; next?: () => void; nextLabel: string }) {
  const [done, setDone] = useState(false);
  return (
    <section className="mt-4 rounded-[28px] bg-white p-5 ring-1 ring-ink/5 sm:p-8">
      <p className="text-center text-xs font-extrabold uppercase tracking-[0.18em] text-mpurple">{title}</p>
      <p className="mt-1 text-center text-sm font-bold text-ink-soft">Glisse le rond sous chaque mot</p>
      <div className="mt-6">
        <SentenceSlider key={sentence.id} sentence={sentence} onDone={() => setDone(true)} />
      </div>
      {done && (
        <div className="animate-rise mt-5 text-center" aria-live="polite">
          <p className="font-display text-2xl font-bold text-ink">Bravo, tu as lu toute la phrase !</p>
          {next && (
            <button type="button" onClick={next} className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-mpurple px-6 font-extrabold text-cream">
              {nextLabel} <span aria-hidden="true" className="ml-2">→</span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}

function Phrases({ library }: { library: ReadSentence[] }) {
  // Start somewhere different each day, so the first sentences don't always repeat.
  const [i, setI] = useState(() => Math.floor(Date.now() / 86_400_000) % library.length);
  const s = library[i % library.length];
  return (
    <div>
      <Reader key={s.id} title={`Phrase ${(i % library.length) + 1} sur ${library.length}`} sentence={s} next={() => setI((n) => n + 1)} nextLabel="Phrase suivante" />
      <div className="mt-3 flex justify-center">
        <button type="button" onClick={() => setI((n) => n + 1)} className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-bold text-ink-soft hover:bg-ink/5">
          Passer cette phrase →
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- mon livre */

function Livre({ today }: { today: (ReadSentence & { word: string; syllables: string }) | null }) {
  const book = useBook();
  const child = useChildMode();
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const reading = book.find((b) => b.text === open) ?? null;
  const tooLong = text.trim() !== '' && !readable(text);

  if (reading) {
    return (
      <div>
        <Reader title={reading.book ? `Mon livre · ${reading.book}` : 'Mon livre'} sentence={{ id: `livre-${reading.text}`, text: reading.text, word: today?.word, syllables: today?.syllables }} nextLabel="" />
        <div className="mt-3 flex justify-center">
          <button type="button" onClick={() => setOpen(null)} className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-bold text-ink-soft hover:bg-ink/5">
            ← Mes phrases
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4">
      <section className="rounded-[28px] bg-white p-5 ring-1 ring-ink/5 sm:p-6">
        <h2 className="font-display text-2xl font-bold text-ink">Mon livre</h2>
        <p className="mt-1 text-ink-soft">On lit une phrase ici, avec la barre, puis on la retrouve dans le vrai livre.</p>

        {book.length > 0 ? (
          <ul className="mt-4 grid gap-2">
            {book.map((b) => (
              <li key={b.text} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(b.text)}
                  className="flex min-h-14 flex-1 items-center gap-3 rounded-2xl bg-cream px-4 py-3 text-left transition-colors hover:bg-sand"
                >
                  <span className="font-read text-lg font-bold leading-snug text-ink">{b.text}</span>
                  <span aria-hidden="true" className="ml-auto text-xl text-mred">→</span>
                </button>
                {!child && (
                  <button
                    type="button"
                    onClick={() => removeBookSentence(b.text)}
                    aria-label={`Retirer « ${b.text} »`}
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-ink-soft hover:bg-ink/5"
                  >
                    ✕
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-2xl border-2 border-dashed border-ink/10 p-4 text-center text-ink-soft">
            Pas encore de phrase. {child ? 'Demande à un parent d’en écrire une.' : 'Écris la première ci-dessous.'}
          </p>
        )}
      </section>

      {!child && (
        <form
          className="mt-4 rounded-[28px] bg-sand p-5 sm:p-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim() || tooLong) return;
            addBookSentence(text, title);
            setText('');
          }}
        >
          <h2 className="font-display text-lg font-bold text-ink">Pour le parent : ajoute une phrase</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Recopie une phrase courte du livre de ce soir. Ton enfant la lit ici, puis la retrouve dans le livre.
          </p>
          <label htmlFor="livre-phrase" className="mt-4 block text-sm font-extrabold text-ink">
            La phrase
          </label>
          <textarea
            id="livre-phrase"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={2}
            maxLength={140}
            placeholder="Le petit lion a peur du noir."
            className="mt-1 w-full rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 font-read text-lg text-ink outline-none focus:border-mpurple"
          />
          {tooLong && <p className="mt-1 text-sm font-bold text-mred-dark">Une phrase de 2 à 12 mots, c’est plus facile à lire.</p>}
          <label htmlFor="livre-titre" className="mt-3 block text-sm font-extrabold text-ink">
            Le titre du livre <span className="font-bold text-ink-soft">(facultatif)</span>
          </label>
          <input
            id="livre-titre"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={60}
            className="mt-1 w-full rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 text-base text-ink outline-none focus:border-mpurple"
          />
          <button
            type="submit"
            disabled={!text.trim() || tooLong}
            className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full bg-mred px-6 font-extrabold text-cream disabled:opacity-40"
          >
            Ajouter à mon livre
          </button>
          <p className="mt-2 text-center text-xs text-ink-soft">Gardé sur cet appareil, {MAX_BOOK_SENTENCES} phrases au plus.</p>
        </form>
      )}

      {today && <Hunt word={today.word} syllables={today.syllables} />}
    </div>
  );
}
