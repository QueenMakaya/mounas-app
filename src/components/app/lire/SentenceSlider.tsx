'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SYLLABLE_COLORS } from '@/components/app/SyllableWord';
import { tokenize, type ReadSentence } from '@/lib/lire-text';
import { useSpeech } from '@/lib/useSpeech';

/** Font size bounds (px): the sentence shrinks to stay on one line, down to MIN. */
const MAX = 56;
const MIN = 22;
/** Room left of the first word and right of the last one, for the ball and the star. */
const PAD_L = 24;
const PAD_R = 38;

/**
 * A whole sentence, read word by word, on ONE line with the ball rolling
 * right under the words: each word has its bar, and the ball rides on those
 * bars, like the finger a parent slides under the line of a book. A word
 * lights up and is heard as the ball reaches it; at the star the whole
 * sentence is read again. The activity's word keeps its syllable colours.
 *
 * The text shrinks to fit the width. A sentence still too long at the
 * smallest size scrolls sideways, following the ball.
 *
 * The ball stays where the child lets go, so a long sentence can be read in
 * several goes. Keyboard arrows step word by word. Give it `key={sentence.id}`
 * so a new sentence starts from the beginning.
 */
export default function SentenceSlider({ sentence, onDone }: { sentence: ReadSentence; onDone?: () => void }) {
  const tokens = useMemo(() => tokenize(sentence.text, sentence.word, sentence.syllables), [sentence]);
  const { speak, speakQueued, supported } = useSpeech();
  const boxRef = useRef<HTMLDivElement>(null); // the visible width (scrolls if needed)
  const rowRef = useRef<HTMLDivElement>(null); // the words, on one line
  const [size, setSize] = useState(MAX);
  // The line is wider than the screen even at MIN: it scrolls, with soft edges.
  const [wide, setWide] = useState(false);
  const [pos, setPos] = useState(0); // 0..1 from the first word's start to the last word's end
  const [dragging, setDragging] = useState(false);
  // Words read so far (0 = none, tokens.length = all).
  const [lit, setLit] = useState(0);
  const litRef = useRef(0);
  const [done, setDone] = useState(false);
  const doneRef = useRef(false);

  // Fit the line to the width: text width scales with the font size.
  useEffect(() => {
    const box = boxRef.current;
    const row = rowRef.current;
    if (!box || !row) return;
    const fit = () => {
      const avail = box.clientWidth - PAD_L - PAD_R;
      const w = row.scrollWidth;
      if (avail <= 0 || w <= 0) return;
      setWide(w > avail + 1);
      setSize((s) => {
        const next = Math.max(MIN, Math.min(MAX, Math.floor((s * avail) / w)));
        return Math.abs(next - s) >= 1 ? next : s;
      });
    };
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    ro.observe(row);
    return () => ro.disconnect();
  }, [tokens]);

  // Each word's centre along the line (0..1).
  const stops = () => {
    const row = rowRef.current?.getBoundingClientRect();
    const els = Array.from(rowRef.current?.querySelectorAll<HTMLElement>('[data-word]') ?? []);
    if (!row || row.width === 0 || els.length !== tokens.length) return tokens.map((_, k) => (k + 0.5) / tokens.length);
    return els.map((el) => {
      const r = el.getBoundingClientRect();
      return (r.left + r.width / 2 - row.left) / row.width;
    });
  };

  // How many words the ball has reached at p: a word counts from its left part.
  const reachedAt = (p: number) => {
    const st = stops();
    let n = 0;
    st.forEach((c, j) => {
      const prev = j === 0 ? 0 : st[j - 1];
      if (p >= c - (c - prev) / 2) n = j + 1;
    });
    return n;
  };

  // Light the words up to n; the newest one is heard.
  const reach = (n: number) => {
    if (n <= litRef.current) return;
    litRef.current = n;
    setLit(n);
    if (supported && !doneRef.current) speak(tokens[n - 1].say, 0.75);
  };

  // The star: the whole sentence, then the bravo.
  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    litRef.current = tokens.length;
    setLit(tokens.length);
    setDone(true);
    if (supported) {
      speak(sentence.text, 0.85);
      speakQueued('Tu as essayé jusqu’au bout, bravo !');
    }
    onDone?.();
  };

  // Keep the ball in view when the line scrolls.
  const follow = (p: number) => {
    const box = boxRef.current;
    const row = rowRef.current;
    if (!box || !row || box.scrollWidth <= box.clientWidth) return;
    const x = PAD_L + p * row.offsetWidth;
    if (x > box.scrollLeft + box.clientWidth - 80) box.scrollLeft = x - box.clientWidth + 80;
    else if (x < box.scrollLeft + 60) box.scrollLeft = Math.max(0, x - 60);
  };

  const move = (clientX: number) => {
    const r = rowRef.current!.getBoundingClientRect();
    // A little past the last word (the star) counts as the end.
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    const end = clientX > r.right + 16;
    setPos(Math.min(p, 1));
    reach(reachedAt(p));
    if (end) finish();
    follow(p);
  };

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowUp' && e.key !== 'End') return;
    e.preventDefault();
    if (e.key === 'End' || litRef.current >= tokens.length) {
      setPos(1);
      finish();
      follow(1);
      return;
    }
    const n = litRef.current + 1;
    const p = stops()[n - 1];
    setPos(p);
    reach(n);
    follow(p);
  };

  const again = () => {
    litRef.current = 0;
    doneRef.current = false;
    setLit(0);
    setPos(0);
    setDone(false);
    if (boxRef.current) boxRef.current.scrollLeft = 0;
  };

  return (
    <div>
      <div
        ref={boxRef}
        className="w-full overflow-x-auto overflow-y-hidden pb-1 [contain:inline-size] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={wide ? { maskImage: 'linear-gradient(to right, transparent, #000 18px, #000 calc(100% - 28px), transparent)' } : undefined}
      >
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
          className="relative mx-auto w-max cursor-grab touch-none select-none rounded-3xl pb-7 pt-2 outline-none focus-visible:ring-4 focus-visible:ring-mamber/60 active:cursor-grabbing"
          style={{ touchAction: 'none', paddingLeft: PAD_L, paddingRight: PAD_R }}
        >
          {/* The words, one line, each with its bar. */}
          <div ref={rowRef} className="flex flex-nowrap gap-x-[0.38em] whitespace-nowrap font-read font-bold leading-none" style={{ fontSize: size }}>
            {tokens.map((t, i) => {
              const on = i < lit;
              return (
                <span key={i} data-word className={`flex flex-col transition-colors duration-200 ${on ? 'text-ink' : 'text-ink/25'}`}>
                  <span className="pb-[0.42em]">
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
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2.5 rounded-full transition-colors duration-200 ${on ? (t.key ? 'bg-mred' : 'bg-mpurple') : 'bg-ink/10'}`}
                  />
                </span>
              );
            })}
          </div>

          {/* The star at the end of the line: reaching it reads the whole sentence. */}
          <span
            aria-hidden="true"
            className={`absolute bottom-7 flex h-8 w-8 translate-y-[calc(50%-5px)] items-center justify-center rounded-full text-base transition-colors ${
              done ? 'bg-mamber' : 'bg-white ring-1 ring-ink/10'
            }`}
            style={{ right: 4 }}
          >
            ⭐
          </span>

          {/* The ball rides on the bars, right under the words. */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-7 flex h-11 w-11 -translate-x-1/2 translate-y-[calc(50%-5px)] items-center justify-center rounded-full bg-mred text-lg font-black text-cream shadow-[0_4px_0_rgba(26,26,26,0.2)] ${
              dragging ? 'scale-110' : 'transition-[left,transform] duration-300'
            }`}
            style={{ left: done ? `calc(100% - ${PAD_R / 2}px)` : `calc(${PAD_L}px + (100% - ${PAD_L + PAD_R}px) * ${pos})` }}
          >
            ➜
          </span>
        </div>
      </div>

      <p className="mt-2 text-center text-sm font-bold text-ink-soft">
        {done ? 'Toute la phrase !' : lit === 0 ? 'Pose le doigt sur la boule rouge et glisse sous les mots' : 'Continue jusqu’à l’étoile ⭐'}
      </p>

      {lit > 0 && (
        <div className="mt-1 flex justify-center">
          <button type="button" onClick={again} className="inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-sm font-bold text-ink-soft hover:bg-ink/5">
            ↺ On relit depuis le début
          </button>
        </div>
      )}
    </div>
  );
}
