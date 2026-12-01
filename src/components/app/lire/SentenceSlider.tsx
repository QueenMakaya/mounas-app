'use client';

import { useMemo, useRef, useState } from 'react';
import { SYLLABLE_COLORS } from '@/components/app/SyllableWord';
import { tokenize, type ReadSentence } from '@/lib/lire-text';
import { useSpeech } from '@/lib/useSpeech';

/**
 * A whole sentence, read word by word: the same ball and rail as « Glisse sous
 * le mot » in the word of the day (ActivityFlow's SoundSlider), but each stop
 * is a word. A word lights up and is heard as the ball passes under it; its
 * bar fills in. At the end of the rail the whole sentence is read again.
 * The activity's word keeps its syllable colours, as on the Mot du Jour card.
 *
 * The ball stays where the child lets go, so a long sentence can be read in
 * several goes. Keyboard arrows step word by word. Give it `key={sentence.id}`
 * so a new sentence starts from the beginning.
 */
export default function SentenceSlider({ sentence, onDone }: { sentence: ReadSentence; onDone?: () => void }) {
  const tokens = useMemo(() => tokenize(sentence.text, sentence.word, sentence.syllables), [sentence]);
  const { speak, speakQueued, supported } = useSpeech();
  const rowRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(0);
  const [dragging, setDragging] = useState(false);
  // Words read so far (0 = none, tokens.length = all).
  const [lit, setLit] = useState(0);
  const litRef = useRef(0);
  const [done, setDone] = useState(false);

  // Each word's centre along the rail (0..1). A sentence on several lines
  // gets even steps, since the rail is one line.
  const stops = () => {
    const even = tokens.map((_, k) => 0.04 + ((k + 0.5) / tokens.length) * 0.88);
    const rail = railRef.current?.getBoundingClientRect();
    const els = Array.from(rowRef.current?.querySelectorAll<HTMLElement>('[data-word]') ?? []);
    if (!rail || rail.width === 0 || els.length !== tokens.length) return even;
    const rects = els.map((el) => el.getBoundingClientRect());
    if (rects.some((r) => Math.abs(r.top - rects[0].top) > 4)) return even;
    return rects.map((r) => Math.min(0.94, Math.max(0, (r.left + r.width / 2 - rail.left) / rail.width)));
  };

  // How many words the ball has reached at p: a word counts from its left half.
  const reachedAt = (p: number) => {
    if (p >= 0.97) return tokens.length;
    const st = stops();
    let n = 0;
    st.forEach((c, j) => {
      const prev = j === 0 ? 0 : st[j - 1];
      if (p >= c - (c - prev) / 2) n = j + 1;
    });
    return n;
  };

  const reach = (n: number) => {
    if (n <= litRef.current) return;
    litRef.current = n;
    setLit(n);
    if (n >= tokens.length) {
      setDone(true);
      if (supported) {
        speak(sentence.text, 0.85);
        speakQueued('Tu as essayé jusqu’au bout, bravo !');
      }
      onDone?.();
    } else if (supported) {
      speak(tokens[n - 1].say, 0.75);
    }
  };

  const move = (clientX: number) => {
    const r = railRef.current!.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    setPos(p);
    reach(reachedAt(p));
  };

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowUp' && e.key !== 'End') return;
    e.preventDefault();
    const n = e.key === 'End' ? tokens.length : Math.min(tokens.length, litRef.current + 1);
    const st = stops();
    setPos(n >= tokens.length ? 1 : st[n - 1]);
    reach(n);
  };

  const again = () => {
    litRef.current = 0;
    setLit(0);
    setPos(0);
    setDone(false);
  };

  return (
    <div>
      <div ref={rowRef} className="flex flex-wrap justify-center gap-x-[0.38em] gap-y-6 font-read text-[clamp(2rem,8vw,3.4rem)] font-bold leading-tight">
        {tokens.map((t, i) => {
          const on = i < lit;
          return (
            <button
              key={i}
              type="button"
              data-word
              onClick={() => supported && speak(t.say, 0.75)}
              className={`relative pb-3 transition-colors duration-200 ${on ? 'text-ink' : 'text-ink/25'}`}
            >
              {t.key ? (
                <>
                  {t.key.before}
                  {t.key.slices.map((s, j) => (
                    <span key={j} style={{ color: SYLLABLE_COLORS[j % SYLLABLE_COLORS.length], opacity: on ? 1 : 0.4 }}>
                      {s}
                    </span>
                  ))}
                  {t.key.after}
                </>
              ) : (
                t.show
              )}
              <span
                aria-hidden="true"
                className={`absolute inset-x-[6%] bottom-0 h-2 rounded-full transition-colors duration-200 ${
                  on ? (t.key ? 'bg-mred' : 'bg-mpurple') : 'bg-ink/10'
                }`}
              />
            </button>
          );
        })}
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label="Glisse sous la phrase pour lire chaque mot"
        aria-valuemin={0}
        aria-valuemax={tokens.length}
        aria-valuenow={lit}
        aria-valuetext={lit === 0 ? 'Début de la phrase' : lit >= tokens.length ? `Toute la phrase : ${sentence.text}` : tokens[lit - 1].say}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          move(e.clientX);
        }}
        onPointerMove={(e) => dragging && move(e.clientX)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onKeyDown={onKey}
        className="relative mt-8 h-14 cursor-grab touch-none select-none rounded-full outline-none focus-visible:ring-4 focus-visible:ring-mamber/60 active:cursor-grabbing"
        style={{ touchAction: 'none' }}
      >
        <div ref={railRef} className="absolute inset-y-0 left-6 right-6">
          <div className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 rounded-full bg-white ring-1 ring-ink/10" />
          <div
            className={`absolute left-0 top-1/2 h-3 -translate-y-1/2 rounded-full bg-mamber ${dragging ? '' : 'transition-[width] duration-300'}`}
            style={{ width: `${pos * 100}%` }}
          />
          <span
            aria-hidden="true"
            className={`absolute right-0 top-1/2 flex h-8 w-8 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full text-base transition-colors ${
              done ? 'bg-mamber' : 'bg-white ring-1 ring-ink/10'
            }`}
          >
            ⭐
          </span>
          <span
            aria-hidden="true"
            className={`absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-mred text-xl font-black text-cream shadow-[0_4px_0_rgba(26,26,26,0.2)] ${
              dragging ? 'scale-110' : 'transition-[left,transform] duration-300'
            }`}
            style={{ left: `${pos * 100}%` }}
          >
            ➜
          </span>
        </div>
      </div>

      {lit > 0 && (
        <div className="mt-3 flex justify-center">
          <button type="button" onClick={again} className="inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-sm font-bold text-ink-soft hover:bg-ink/5">
            ↺ On relit depuis le début
          </button>
        </div>
      )}
    </div>
  );
}
