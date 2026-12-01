'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SYLLABLE_COLORS } from '@/components/app/SyllableWord';
import { tokenize, type ReadSentence, type Token } from '@/lib/lire-text';
import { useSpeech } from '@/lib/useSpeech';

/** Font size bounds (px), from the reader's width. */
const MAX = 52;
const MIN = 30;
/** Room left of the words for the ball, right of them for the star. */
const PAD_L = 24;
const PAD_R = 40;
/** Words are measured once at this size; widths scale with the font size. */
const REF = 100;
const GAP = 0.34; // em, between words

/**
 * A whole sentence, read line by line like in a book (and like Reading.com):
 * the sentence is cut into short lines (after a comma, or when the next word
 * would not fit), only one line is active, with the ball rolling on the bars
 * right under its words. The line already read stays pale above, the next
 * one waits pale below. At the end of a line it moves up and the next one
 * comes to the middle; the child puts the finger back at the start of it.
 * The star at the end of the last line reads the whole sentence again.
 * The activity's word keeps its syllable colours, as on the Mot du Jour card.
 *
 * Keyboard arrows step word by word. Give it `key={sentence.id}` so a new
 * sentence starts from the beginning.
 */
export default function SentenceSlider({ sentence, onDone }: { sentence: ReadSentence; onDone?: () => void }) {
  const tokens = useMemo(() => tokenize(sentence.text, sentence.word, sentence.syllables), [sentence]);
  const { speak, speakQueued, supported } = useSpeech();
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const wordsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [size, setSize] = useState(MAX);
  const [lines, setLines] = useState<number[][]>(() => [tokens.map((_, i) => i)]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const [pos, setPos] = useState(0); // 0..1 along the active line's words
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef(false);
  // Words read so far (0 = none, tokens.length = all).
  const [lit, setLit] = useState(0);
  const litRef = useRef(0);
  const [done, setDone] = useState(false);
  const doneRef = useRef(false);
  const linesRef = useRef(lines);

  // Cut the sentence into lines that fit the width.
  useEffect(() => {
    const box = boxRef.current;
    const measure = measureRef.current;
    if (!box || !measure) return;
    const fit = () => {
      const w = box.clientWidth;
      if (w <= 0) return;
      const avail = w - PAD_L - PAD_R;
      const raw = Array.from(measure.children).map((el) => (el as HTMLElement).offsetWidth / REF); // width per px of font
      const oneLine = raw.reduce((a, x) => a + x, 0) + GAP * Math.max(0, raw.length - 1);
      // Biggest size from the width; a sentence that fits on one line a bit
      // smaller (down to 3/4 of it) shrinks instead of being cut.
      const big = Math.max(MIN, Math.min(MAX, Math.floor(w / 10)));
      const fitsOne = Math.floor(avail / oneLine);
      const s = fitsOne >= big ? big : fitsOne >= Math.max(MIN, big * 0.75) ? fitsOne : big;
      const widths = raw.map((x) => x * s);
      const gap = GAP * s;
      const width = (ids: number[]) => ids.reduce((a, id, k) => a + (k ? gap : 0) + (widths[id] ?? 0), 0);
      // A comma ends a line (but never leaves the last word alone).
      const groups: number[][] = [[]];
      tokens.forEach((t, i) => {
        groups[groups.length - 1].push(i);
        if (/[,;:]$/.test(t.show) && i < tokens.length - 2) groups.push([]);
      });
      // Each group is cut like in a book: as few lines as possible, evenly
      // filled, and never one word alone on the group's last line when it
      // can be avoided (all the ways to cut are tried: groups are short).
      const cut = (g: number[]) => {
        const best: { cost: number; from: number }[] = [{ cost: 0, from: -1 }];
        for (let i = 1; i <= g.length; i++) {
          best[i] = { cost: Infinity, from: -1 };
          for (let j = i - 1; j >= 0; j--) {
            const w = width(g.slice(j, i));
            if (w > avail && i - j > 1) break;
            const slack = Math.max(0, avail - w) / avail;
            const alone = i === g.length && i - j === 1 && g.length > 1 ? 4 : 0;
            const cost = best[j].cost + 10 + slack * slack + alone;
            if (cost < best[i].cost) best[i] = { cost, from: j };
          }
        }
        const out: number[][] = [];
        for (let i = g.length; i > 0; i = best[i].from) out.unshift(g.slice(best[i].from, i));
        return out;
      };
      const next = groups.filter((g) => g.length).flatMap(cut);
      setSize(s);
      // Only before reading starts: never reshuffle a line under the child's finger.
      if (litRef.current === 0 && JSON.stringify(next) !== JSON.stringify(linesRef.current)) {
        linesRef.current = next;
        setLines(next);
      }
    };
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    ro.observe(measure);
    return () => ro.disconnect();
  }, [tokens]);

  const say = (text: string) => supported && speak(text, 0.75);

  // Light the words up to n (a global count); the newest one is heard.
  const reach = (n: number) => {
    if (n <= litRef.current) return;
    litRef.current = n;
    setLit(n);
    if (!doneRef.current) say(tokens[n - 1].say);
  };

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    litRef.current = tokens.length;
    setLit(tokens.length);
    setPos(1);
    setDone(true);
    if (supported) {
      speak(sentence.text, 0.85);
      speakQueued('Tu as essayé jusqu’au bout, bravo !');
    }
    onDone?.();
  };

  // End of a line that is not the last: it moves up, the next comes to the middle.
  const nextLine = () => {
    const k = activeRef.current;
    if (k >= linesRef.current.length - 1) return;
    dragRef.current = false;
    setDragging(false);
    setTimeout(() => {
      activeRef.current = k + 1;
      setActive(k + 1);
      setPos(0);
    }, 250);
  };

  // Where the ball is along the active line's words, and what it has reached.
  const move = (clientX: number) => {
    const el = wordsRefs.current[activeRef.current];
    const line = linesRef.current[activeRef.current];
    if (!el || !line) return;
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    setPos(p);
    let n = litRef.current;
    Array.from(el.querySelectorAll<HTMLElement>('[data-word]')).forEach((w, j) => {
      const wr = w.getBoundingClientRect();
      if (clientX >= wr.left + wr.width * 0.35) n = Math.max(n, line[j] + 1);
    });
    reach(n);
    const last = activeRef.current === linesRef.current.length - 1;
    if (!last && p >= 1) {
      reach(line[line.length - 1] + 1);
      nextLine();
    } else if (last && clientX > r.right + 16) {
      reach(tokens.length);
      finish();
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowUp' && e.key !== 'End') return;
    e.preventDefault();
    if (e.key === 'End' || litRef.current >= tokens.length) return finish();
    const line = linesRef.current[activeRef.current];
    const n = litRef.current + 1;
    reach(n);
    const j = line.indexOf(n - 1);
    setPos(j < 0 ? 1 : (j + 0.5) / line.length);
    if (n - 1 === line[line.length - 1] && activeRef.current < linesRef.current.length - 1) nextLine();
  };

  const again = () => {
    litRef.current = 0;
    doneRef.current = false;
    activeRef.current = 0;
    setLit(0);
    setActive(0);
    setPos(0);
    setDone(false);
  };

  const lineH = Math.round(size * 1.55 + 34);
  const shown = Math.min(lines.length, 3);
  const shift = active === 0 ? 0 : (active - 1) * lineH;
  const isLast = active === lines.length - 1;

  return (
    <div>
      {/* Hidden: every word once at REF px, to know how wide each one is. */}
      <div ref={measureRef} aria-hidden="true" className="pointer-events-none invisible absolute -left-[9999px] top-0 flex whitespace-nowrap font-read font-bold" style={{ fontSize: REF }}>
        {tokens.map((t, i) => (
          <span key={i}>{t.show}</span>
        ))}
      </div>

      <div
        ref={boxRef}
        role="slider"
        tabIndex={0}
        aria-label="Glisse sous la ligne pour lire chaque mot"
        aria-valuemin={0}
        aria-valuemax={tokens.length}
        aria-valuenow={lit}
        aria-valuetext={lit === 0 ? 'Début de la phrase' : lit >= tokens.length ? `Toute la phrase : ${sentence.text}` : tokens[lit - 1].say}
        onPointerDown={(e) => {
          if (doneRef.current) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          dragRef.current = true;
          setDragging(true);
          move(e.clientX);
        }}
        onPointerMove={(e) => dragRef.current && move(e.clientX)}
        onPointerUp={() => {
          dragRef.current = false;
          setDragging(false);
        }}
        onPointerCancel={() => {
          dragRef.current = false;
          setDragging(false);
        }}
        onKeyDown={onKey}
        className="relative cursor-grab touch-none select-none overflow-hidden rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-mamber/60 active:cursor-grabbing"
        style={{ touchAction: 'none', height: shown * lineH }}
      >
        <div className="transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateY(${-shift}px)` }}>
          {lines.map((line, li) => (
            <div
              key={li}
              className={`flex items-center justify-center transition-opacity duration-300 ${li === active ? 'opacity-100' : 'opacity-40'}`}
              style={{ height: lineH, paddingLeft: PAD_L, paddingRight: PAD_R }}
            >
              <div
                ref={(el) => {
                  wordsRefs.current[li] = el;
                }}
                className="relative flex whitespace-nowrap font-read font-bold leading-none"
                style={{ fontSize: size, gap: `${GAP}em` }}
              >
                {line.map((i) => (
                  <Word key={i} t={tokens[i]} on={i < lit} />
                ))}

                {li === lines.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-[5px] flex h-8 w-8 translate-y-1/2 items-center justify-center rounded-full text-base transition-colors ${
                      done ? 'bg-mamber' : 'bg-white ring-1 ring-ink/10'
                    }`}
                    style={{ left: 'calc(100% + 6px)' }}
                  >
                    ⭐
                  </span>
                )}

                {li === active && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-[5px] flex h-11 w-11 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-mred text-lg font-black text-cream shadow-[0_4px_0_rgba(26,26,26,0.2)] ${
                      dragging ? 'scale-110' : 'transition-[left,transform] duration-300'
                    }`}
                    style={{ left: done && isLast ? 'calc(100% + 22px)' : `${pos * 100}%` }}
                  >
                    ➜
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-2 text-center text-sm font-bold text-ink-soft">
        {done
          ? 'Toute la phrase !'
          : lit === 0
            ? 'Pose le doigt sur la boule rouge et glisse sous les mots'
            : isLast
              ? 'Continue jusqu’à l’étoile ⭐'
              : 'Au bout de la ligne, on descend à la suivante'}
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

/** One word with its bar; the activity's word keeps its syllable colours. */
function Word({ t, on }: { t: Token; on: boolean }) {
  return (
    <span data-word className={`flex flex-col transition-colors duration-200 ${on ? 'text-ink' : 'text-ink/40'}`}>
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
      <span aria-hidden="true" className={`h-2.5 rounded-full transition-colors duration-200 ${on ? (t.key ? 'bg-mred' : 'bg-mpurple') : 'bg-ink/10'}`} />
    </span>
  );
}
