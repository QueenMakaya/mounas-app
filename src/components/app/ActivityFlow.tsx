'use client';

import Link from 'next/link';
import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import type { Activity } from '@/lib/airtable';
import { levelLabel } from '@/lib/levels';
import { currentStreak, isCompletedToday, learnedWords, localDate, markCompleted } from '@/lib/progress';
import { useSpeech } from '@/lib/useSpeech';
import { SOUNDS, wordSounds, type Sound } from '@/lib/phonics';
import { playChime } from '@/lib/chime';
import SyllableWord, { SYLLABLE_COLORS, syllableParts } from '@/components/app/SyllableWord';
import SpeakButton from '@/components/app/SpeakButton';
import MysteryWord, { type DiscoverMode } from '@/components/app/MysteryWord';
import DrawingCanvas, { type DrawingCanvasHandle } from '@/components/app/DrawingCanvas';
import WritingModePicker, { useWritingMode, writingModel, type WritingMode } from '@/components/app/WritingModePicker';
import { nextWords, trickySounds, wordsWithSound, type WordCard } from '@/lib/related';
import type { Mission } from '@/lib/missions';
import MissionPlayer from '@/components/app/MissionPlayer';
import { markWordDoneToday, useChildMode, useWordsDoneToday, useWordsPerDay, wordsDoneToday, wordsPerDay } from '@/lib/child-mode';
import { ANOTHER_WORD, DAY_DONE, STEP_PROMPTS, TRY_AGAIN, YOUR_TURN, praiseFor, type Prompt } from '@/lib/prompts';
import KidIcon, { HintHand } from '@/components/app/kid/KidIcon';
import KidPrompt from '@/components/app/kid/KidPrompt';
import ParentLock from '@/components/app/kid/ParentLock';
import { useTries } from '@/components/app/kid/useTries';
import { gamesOfTheDay, type GameKey } from '@/lib/games';
import { useReviewChoice } from '@/lib/review';
import { ReviewOption } from '@/components/app/ReviewWords';
import { CalculIcon } from '@/components/app/AppSections';
import { GUARANTEE, MONTHLY_PRICE, STRIPE_PAYMENT_LINK, TRIAL_DAYS } from '@/lib/config';
import ExpoOffer from '@/components/expo/ExpoOffer';
import { useExpoVisit } from '@/lib/expo-client';
import FindImage from '@/components/app/games/FindImage';
import SoundFishing from '@/components/app/games/SoundFishing';
import MissingWord from '@/components/app/games/MissingWord';
import FindWord from '@/components/app/games/FindWord';
import PhrasePoem from '@/components/app/PhrasePoem';
import FeedMounas from '@/components/app/games/FeedMounas';

/*
 * The daily activity as a guided flow: one step per screen, a progress bar,
 * and big Précédent / Suivant buttons in the thumb zone. A parent does this
 * with a toddler on their lap — one clear thing to do at a time beats a long
 * scroll of eight coloured blocks.
 */

type StepKey = 'decouvrir' | 'lire' | 'syllabes' | 'epeler' | 'ecrire' | 'dessiner' | 'activite' | 'chanson' | 'mission' | GameKey;

type StepDef = {
  key: StepKey;
  emoji: string;
  name: string;
  heading: string;
  minutes: number;
  accent: string;
  tint: string;
  /** Shown as "Facultatif": the family can skip it. */
  optional?: boolean;
};

/*
 * The order follows how a parent actually teaches the word (tested with a
 * child): see it, count its syllables, read its sounds; then an optional
 * chat/activity and « Ma phrase et ma comptine » (the child's own sentence
 * and the word's poem, together); then spell it with sounds and write it.
 * (« Le dire », saying the word three times, was removed on 27 Oct. at
 * Pam's request.) Spelling and writing start at level 2 — level 1 is for the youngest,
 * who get « Dessiner » instead: the same canvas, opening on the blank page
 * (the dotted word stays one tap away). Asked by Pam on 2 Nov. after ARBRE.
 * A linked mission (calcul, problème) comes last, as an optional bonus.
 *
 * Around that fixed order, the day adds variety: one or two mini-games slot
 * in where they fit: the sound fishing after reading the sounds, the picture
 * and « Trouve le mot » after the sounds, and « Nourris le Mounas » replaces
 * « Épeler » on its days. The day always opens on the mystery word; words
 * learned before (« Les mots qui reviennent ») are an option offered under it
 * and again at the end, never a step of their own.
 */
function buildSteps(a: Activity, hasMission: boolean, games: GameKey[] = []): StepDef[] {
  const level = parseInt(a.difficulty, 10) || 1;
  const writing = level >= 2;
  const game = (k: GameKey) => games.includes(k);
  const steps: (StepDef | false)[] = [
    { key: 'decouvrir', emoji: '✨', name: 'Le mot mystère', heading: 'Le mot mystère du jour', minutes: 1, accent: '#E63946', tint: '#FDECEE' },
    { key: 'syllabes', emoji: '👏', name: 'Syllabes', heading: 'On compte les syllabes', minutes: 1, accent: '#0E8C80', tint: '#E3F8F5' },
    { key: 'lire', emoji: '📖', name: 'Les sons', heading: 'On lit les sons ensemble', minutes: 2, accent: '#E08A1E', tint: '#FEF3E2' },
    game('jeu-peche') && { key: 'jeu-peche', emoji: '🎣', name: 'La pêche', heading: 'La pêche aux sons', minutes: 1, accent: '#1D6FA4', tint: '#E4F0F8' },
    game('jeu-image') && { key: 'jeu-image', emoji: '🖼️', name: 'L’image', heading: 'Trouve l’image', minutes: 1, accent: '#D4530C', tint: '#FCEBDD' },
    game('jeu-phrase') && { key: 'jeu-phrase', emoji: '🧩', name: 'La phrase', heading: 'Le mot qui manque', minutes: 1, accent: '#2D9B6F', tint: '#E5F4EC' },
    game('jeu-mot') && { key: 'jeu-mot', emoji: '🔎', name: 'Trouve le mot', heading: 'Trouve le mot', minutes: 1, accent: '#2D9B6F', tint: '#E5F4EC' },
    { key: 'activite', emoji: '💬', name: 'On en parle', heading: a.activityTitle ? `On en parle · ${a.activityTitle}` : 'On en parle', minutes: 3, accent: '#1D6FA4', tint: '#E4F0F8', optional: true },
    // « Ma phrase » (and the poem when the word has one): for every word.
    { key: 'chanson', emoji: '🎤', name: 'Ma phrase', heading: a.songLyrics.trim() ? 'Ma phrase et ma comptine' : 'Ma phrase', minutes: 2, accent: '#D4530C', tint: '#FCEBDD' },
    writing && !game('jeu-nourris') && { key: 'epeler', emoji: '🔤', name: 'Épeler', heading: 'Construis le mot avec les sons', minutes: 1, accent: '#993556', tint: '#F8E8EE' },
    writing && game('jeu-nourris') && { key: 'jeu-nourris', emoji: '😋', name: 'Le Mounas', heading: 'Nourris le Mounas', minutes: 1, accent: '#E63946', tint: '#FDECEE' },
    writing && { key: 'ecrire', emoji: '✍️', name: 'Écrire', heading: 'On écrit le mot', minutes: 2, accent: '#2D9B6F', tint: '#E5F4EC' },
    !writing && { key: 'dessiner', emoji: '🎨', name: 'Dessiner', heading: 'On dessine le mot', minutes: 2, accent: '#2D9B6F', tint: '#E5F4EC' },
    hasMission && { key: 'mission', emoji: '🧩', name: 'Mission', heading: 'La mission du jour', minutes: 3, accent: '#C7600A', tint: '#FEF3E2', optional: true },
  ];
  return steps.filter((x): x is StepDef => Boolean(x));
}

/** The child-mode instruction for a step (the first step depends on how the word is discovered). */
function promptFor(step: StepDef, mode: DiscoverMode): Prompt | undefined {
  return STEP_PROMPTS[step.key === 'decouvrir' ? `decouvrir-${mode}` : step.key];
}

const subscribeNoop = () => () => {};
const todayLabel = () =>
  new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

/** "Aujourd'hui · mercredi 8 octobre", in the parent's own time zone. */
function TodayChip() {
  const label = useSyncExternalStore(subscribeNoop, todayLabel, () => null);
  if (!label) return null;
  return (
    <span className="rounded-full bg-white px-3 py-1.5 text-ink ring-1 ring-ink/10">
      <span className="hidden sm:inline">Aujourd’hui · </span>
      {label.charAt(0).toUpperCase() + label.slice(1)}
    </span>
  );
}

export default function ActivityFlow({
  activity,
  library,
  mission = null,
  trialOffer = null,
}: {
  activity: Activity;
  library: WordCard[];
  mission?: Mission | null;
  /** Who sees the free-trial card when the word is done: demo families and visitors, never subscribers. */
  trialOffer?: TrialOfferKind | null;
}) {
  // The day (client only: it must be the parent's date) picks the games, and
  // this device's history the words offered for review.
  const today = useSyncExternalStore(subscribeNoop, localDate, () => '');
  const review = useReviewChoice(activity.id);
  const steps = buildSteps(activity, Boolean(mission), today ? gamesOfTheDay(activity, library, today) : []);
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  // Step 1: did the child read the word alone before hearing it?
  const [attempt, setAttempt] = useState<Attempt>(null);
  const [revealed, setRevealed] = useState(false);
  // How the word is discovered: the child reads it (👀 Je lis), or hears it and
  // spells it before turning the cards (👂 J'écoute). The choice is offered at
  // every level, level 1 included (Pam, 26 Oct.). By default a new word is
  // read and, from level 2, a word already learned is heard; the choice is
  // kept once the cards are turned so finishing the word doesn't change it.
  const level = parseInt(activity.difficulty, 10) || 1;
  const known = useSyncExternalStore(subscribeNoop, () => learnedWords().some((l) => l.id === activity.id), () => false);
  const [chosenMode, setChosenMode] = useState<DiscoverMode | null>(null);
  const mode: DiscoverMode = chosenMode ?? (known && level >= 2 ? 'ecoute' : 'lire');
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const { supported: canSpeak, speak, speakSeries, speakQueued } = useSpeech();
  // Child mode: pictures and a voice on top of the parent's guidance.
  const childMode = useChildMode();
  // The step whose success signal fired: its "next" arrow glows.
  const [wonAt, setWonAt] = useState<number | null>(null);

  const step = steps[index];
  const isLast = index === steps.length - 1;
  const minutesLeft = steps.slice(index).reduce((t, s) => t + s.minutes, 0);
  const prompt = finished ? undefined : promptFor(step, mode);
  const glow = childMode && !finished && wonAt === index;

  // No automatic move on: a chime and a word on the effort, then the arrow
  // glows and the child taps it. `chimed`: the step already played the chime.
  const win = (chimed = false) => {
    if (wonAt === index) return;
    setWonAt(index);
    if (!childMode) return;
    if (!chimed) playChime();
    speakQueued(praiseFor(index));
  };

  // Child mode says the step's instruction once, as the step opens. It is not
  // repeated on its own: the child touches the picture to hear it again.
  const spokenFor = useRef('');
  const say = prompt?.say ?? '';
  useEffect(() => {
    if (!childMode || !canSpeak || !say) return;
    const id = `${index}:${say}`;
    if (spokenFor.current === id) return;
    spokenFor.current = id;
    speak(say, 0.85);
  }, [childMode, canSpeak, say, index, speak]);

  const go = (next: number) => {
    moved.current = true;
    if (next >= steps.length) {
      setFinished(true);
      return;
    }
    setFinished(false);
    setIndex(Math.max(0, next));
  };

  // After a step change, bring the new step into view and move focus to its
  // title so screen readers announce it. Skipped on first render.
  useEffect(() => {
    if (!moved.current) return;
    containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    headingRef.current?.focus({ preventScroll: true });
  }, [index, finished]);

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    // Already used by a control (the sounds slider steps with the arrows).
    if (e.defaultPrevented) return;
    if (e.key === 'ArrowRight' && !finished) go(index + 1);
    if (e.key === 'ArrowLeft') go(finished ? steps.length - 1 : index - 1);
  });

  useEffect(() => {
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div ref={containerRef} className="scroll-mt-24">
      {/* ── Top bar: context + progress ── */}
      <div className="mb-5 flex items-center justify-between gap-3">
        {childMode ? (
          <ParentLock />
        ) : (
          <Link
            href="/app"
            className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-bold text-ink hover:bg-ink/5"
          >
            <span aria-hidden="true">←</span> Accueil
          </Link>
        )}
        <div className="flex items-center gap-2 text-xs font-bold">
          <TodayChip />
          {activity.difficulty && (
            <span className="rounded-full bg-mteal-light px-3 py-1.5 text-[#115E59]">
              {levelLabel(activity.difficulty)}
            </span>
          )}
        </div>
      </div>

      <nav aria-label="Étapes de l’activité" className="mb-2">
        <ol className="flex gap-1.5">
          {steps.map((s, i) => {
            const done = finished || i < index;
            const current = !finished && i === index;
            return (
              <li key={s.key} className="flex-1">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Étape ${i + 1} : ${s.name}${done ? ' (faite)' : ''}`}
                  aria-current={current ? 'step' : undefined}
                  className="group flex w-full flex-col items-center gap-1 py-1"
                >
                  <span
                    className="h-2 w-full rounded-full transition-colors"
                    style={{ backgroundColor: done || current ? s.accent : 'rgba(26,26,26,0.1)', opacity: current ? 1 : done ? 0.55 : 1 }}
                  />
                  <span
                    aria-hidden="true"
                    className={`text-base transition-transform group-hover:scale-110 ${current ? 'scale-110' : done ? '' : 'opacity-40 grayscale'}`}
                  >
                    {s.emoji}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
      <p className="mb-5 flex justify-between text-xs font-semibold text-ink-soft" aria-live="polite">
        <span>{finished ? 'Toutes les étapes faites !' : `Étape ${index + 1} sur ${steps.length} · ${step.name}`}</span>
        {!finished && <span>≈ {minutesLeft} min</span>}
      </p>

      {/* ── Step card ── */}
      {finished ? (
        <FinishCard
          activity={activity}
          library={library}
          readAlone={mode === 'lire' && attempt === 'alone'}
          spelledAlone={mode === 'ecoute' && attempt === 'alone'}
          headingRef={headingRef}
          childMode={childMode}
          speak={speak}
          canSpeak={canSpeak}
          review={review}
          trialOffer={trialOffer}
        />
      ) : (
        <section
          key={step.key}
          aria-labelledby="step-heading"
          className="animate-rise overflow-hidden rounded-[28px] bg-white shadow-[0_10px_40px_-12px_rgba(26,26,26,0.18)] ring-1 ring-ink/5"
        >
          <div className="h-2" style={{ backgroundColor: step.accent }} />
          <div className="p-5 sm:p-8">
            {childMode && prompt && (
              <KidPrompt prompt={prompt} accent={step.accent} tint={step.tint} onReplay={canSpeak ? () => speak(prompt.say, 0.85) : undefined} />
            )}
            <p className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em]" style={{ color: step.accent }}>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full text-base"
                style={{ backgroundColor: step.tint }}
              >
                {step.emoji}
              </span>
              Étape {index + 1} · {step.name} · {step.minutes} min
              {step.optional && (
                <span className="rounded-full bg-sand px-2 py-0.5 text-[10px] tracking-wider text-ink-soft">Facultatif</span>
              )}
            </p>
            <h2
              id="step-heading"
              ref={headingRef}
              tabIndex={-1}
              className="mb-6 font-display text-2xl font-bold leading-tight text-ink outline-none sm:text-3xl"
            >
              {step.heading}
            </h2>

            <StepBody
              step={step}
              activity={activity}
              canSpeak={canSpeak}
              speak={speak}
              speakSeries={speakSeries}
              library={library}
              attempt={attempt}
              setAttempt={(a) => {
                setAttempt(a);
                if (a) win();
              }}
              onSuccess={win}
              revealed={revealed}
              onReveal={() => {
                setChosenMode(mode);
                setRevealed(true);
              }}
              mode={mode}
              onModeChange={setChosenMode}
              mission={mission}
            />
          </div>
        </section>
      )}

      {/* Revising earlier words is the family's choice: offered under the first step, never imposed. */}
      {!finished && index === 0 && (
        <div className="mt-5">
          <ReviewOption key="debut" {...review} library={library} canSpeak={canSpeak} speak={speak} where="debut" />
        </div>
      )}

      {/* ── Bottom nav, in the thumb zone ── */}
      <div className="sticky bottom-0 z-30 -mx-4 mt-6 bg-gradient-to-t from-cream via-cream to-cream/0 px-4 pb-[max(env(safe-area-inset-bottom),1rem)] pt-6 sm:-mx-6 sm:px-6">
        <div className="flex gap-3">
          {(index > 0 || finished) && (
            <button
              type="button"
              onClick={() => go(finished ? steps.length - 1 : index - 1)}
              className="min-h-14 rounded-full bg-white px-5 text-base font-bold text-ink shadow-sm ring-1 ring-ink/10 transition-transform hover:bg-sand active:scale-95"
            >
              <span aria-hidden="true">←</span>
              <span className="sr-only sm:not-sr-only sm:ml-1">Précédent</span>
            </button>
          )}
          {!finished && (
            <button
              type="button"
              onClick={() => go(index + 1)}
              className={`inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full px-6 text-lg font-extrabold text-cream shadow-lg transition-transform active:scale-[0.98] ${
                childMode ? 'min-h-16' : ''
              } ${glow ? 'animate-glow outline-4 outline-offset-2 outline-mamber' : ''}`}
              style={{ backgroundColor: isLast ? '#E63946' : '#1A1A1A' }}
            >
              {isLast ? 'Terminer 🎉' : (
                <>
                  <span>Suivant · {steps[index + 1].emoji} {steps[index + 1].name}</span>
                  {childMode ? (
                    <span aria-hidden="true" className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-cream text-ink">
                      <KidIcon name="suivant" className="h-7 w-7" strokeWidth={2.6} />
                    </span>
                  ) : (
                    <span aria-hidden="true">→</span>
                  )}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Step bodies ───────────────────────── */

type BodyProps = {
  step: StepDef;
  activity: Activity;
  canSpeak: boolean;
  speak: (text: string, rate?: number, sound?: string) => void;
  speakSeries: (pieces: { text: string; rate?: number; sound?: string }[], onStep: (i: number | null) => void) => void;
  library: WordCard[];
  attempt: Attempt;
  setAttempt: (a: Attempt) => void;
  revealed: boolean;
  onReveal: () => void;
  mode: DiscoverMode;
  onModeChange?: (mode: DiscoverMode) => void;
  mission: Mission | null;
  /** The step's success signal (child mode: the "next" arrow glows). */
  onSuccess: (chimed?: boolean) => void;
};

type Attempt = 'alone' | 'together' | null;

function StepBody({ step, activity: a, canSpeak, speak, speakSeries, library, attempt, setAttempt, revealed, onReveal, mode, onModeChange, mission, onSuccess }: BodyProps) {
  const game = { activity: a, library, canSpeak, speak, onSuccess, accent: step.accent };
  switch (step.key) {
    case 'jeu-image':
      return (
        <>
          <Stage tint={step.tint}><FindImage {...game} /></Stage>
          <ParentTip>Laisse ton enfant écouter le mot autant de fois qu’il veut avant de choisir. Pas de piège : on cherche ensemble.</ParentTip>
        </>
      );

    case 'jeu-peche':
      return (
        <>
          <Stage tint={step.tint}><SoundFishing {...game} /></Stage>
          <ParentTip>Lisez chaque poisson ensemble, doucement. Ton enfant pêche ceux où il entend le son. Les autres restent dans l’eau.</ParentTip>
        </>
      );

    case 'jeu-mot':
      return (
        <>
          <Stage tint={step.tint}><FindWord {...game} /></Stage>
          <ParentTip>Le mot est caché parmi des mots qui lui ressemblent. Ton enfant regarde chaque lettre, dans l’ordre, avant de choisir : les lettres miroir (b et d, p et q) sont des pièges exprès.</ParentTip>
        </>
      );

    case 'jeu-phrase':
      return (
        <>
          <Stage tint={step.tint}><MissingWord {...game} /></Stage>
          <ParentTip>Lis la phrase en marquant une petite pause au trou, puis ton enfant choisit le mot qui va dedans.</ParentTip>
        </>
      );

    case 'jeu-nourris':
      return (
        <>
          <Stage tint={step.tint}><FeedMounas {...game} /></Stage>
          <ParentTip>Ton enfant dit chaque son à voix haute en le donnant au Mounas, dans l’ordre du mot. Les lettres muettes se mangent aussi !</ParentTip>
        </>
      );

    case 'mission':
      return mission ? <MissionPlayer mission={mission} compact /> : null;

    case 'decouvrir':
      return (
        <ReadItAlone
          step={step}
          activity={a}
          attempt={attempt}
          setAttempt={setAttempt}
          revealed={revealed}
          onReveal={onReveal}
          speak={speak}
          canSpeak={canSpeak}
          mode={mode}
          onModeChange={onModeChange}
        />
      );

    case 'lire':
      return <ReadAlong step={step} activity={a} canSpeak={canSpeak} speak={speak} speakSeries={speakSeries} library={library} onSuccess={onSuccess} />;

    case 'syllabes':
      return <SyllableClap step={step} activity={a} speak={speak} onSuccess={onSuccess} />;

    case 'epeler':
      return <BuildWord step={step} activity={a} canSpeak={canSpeak} speak={speak} onSuccess={onSuccess} />;

    case 'ecrire':
      return <TraceWord step={step} activity={a} onSuccess={onSuccess} />;
    case 'dessiner':
      return <TraceWord step={step} activity={a} onSuccess={onSuccess} draw />;

    case 'activite':
      return <TalkAndDo activity={a} accent={step.accent} />;

    case 'chanson':
      return (
        <>
          <PhrasePoem activity={a} accent={step.accent} tint={step.tint} canSpeak={canSpeak} speak={speak} onSuccess={() => onSuccess()} />
          <ParentTip>
            Laisse ton enfant inventer sa phrase, même toute simple, et écris-la pour lui.{' '}
            {a.songLyrics.trim()
              ? 'Puis récitez ou chantez la comptine ensemble. Les plus grands l’apprennent par cœur.'
              : 'Puis il la dit bien fort, en récitant ou en chantant.'}
          </ParentTip>
        </>
      );
  }
}

/* ───────────────────────── Building blocks ───────────────────────── */

function Stage({ tint, children, align = 'center' }: { tint: string; children: React.ReactNode; align?: 'center' | 'left' }) {
  return (
    <div className={`rounded-3xl px-4 py-8 sm:px-8 ${align === 'center' ? 'text-center' : ''}`} style={{ backgroundColor: tint }}>
      {children}
    </div>
  );
}

function ParentTip({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-5 flex gap-3 rounded-2xl bg-cream p-4 text-base leading-relaxed text-ink">
      <span aria-hidden="true" className="text-xl">💡</span>
      <span>
        <span className="font-extrabold">Astuce parent · </span>
        {children}
      </span>
    </p>
  );
}

function Materials({ items }: { items: string[] }) {
  return (
    <div className="mt-5">
      <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-ink-soft">📋 Matériel</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((m) => (
          <li key={m} className="rounded-full bg-sand px-3 py-1.5 text-sm font-semibold text-ink">{m}</li>
        ))}
      </ul>
    </div>
  );
}

function ReadAlong({ step, activity: a, canSpeak, speak, speakSeries, library, onSuccess }: Pick<BodyProps, 'step' | 'activity' | 'canSpeak' | 'speak' | 'speakSeries' | 'library' | 'onSuccess'>) {
  const sounds = wordSounds(a.frenchWord, a.graphemes);
  const [lit, setLit] = useState<number | null>(null);
  // undefined: the slider is not in use.
  const [slideLit, setSlideLit] = useState<number | null | undefined>(undefined);
  const rowRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const playOne = (i: number) => {
    const s = sounds[i];
    if (s.kind === 'silent' || !s.key) {
      setLit(i);
      return;
    }
    speakSeries([{ text: SOUNDS[s.key].say, sound: s.key }], (step) => setLit(step === null ? null : i));
  };

  // Sound by sound, then the whole word: the child hears the sounds blend.
  const readWithMe = () => {
    const heard = sounds.map((s, i) => ({ s, i })).filter(({ s }) => s.kind !== 'silent' && s.kind !== 'separator' && s.key);
    if (canSpeak) {
      speakSeries(
        [...heard.map(({ s }) => ({ text: SOUNDS[s.key].say, rate: 0.6, sound: s.key })), { text: a.frenchWord, rate: 0.8 }],
        (step) => setLit(step === null ? null : step < heard.length ? heard[step].i : -1),
      );
      return;
    }
    // No voice: still walk through the sounds so the parent can say them.
    if (timer.current) clearInterval(timer.current);
    let k = 0;
    setLit(heard[0]?.i ?? null);
    timer.current = setInterval(() => {
      k += 1;
      if (k > heard.length) {
        if (timer.current) clearInterval(timer.current);
        setLit(null);
      } else {
        setLit(k === heard.length ? -1 : heard[k].i);
      }
    }, 900);
  };

  // While the finger is on the slider, it decides what is lit.
  const shown = slideLit === undefined ? lit : slideLit;

  return (
    <>
      <Stage tint={step.tint}>
        <div className="mx-auto w-fit min-w-[min(100%,280px)] max-w-full">
          <div ref={rowRef} className="flex flex-wrap items-end justify-center gap-1.5 sm:gap-2" aria-label={`Les sons du mot ${a.frenchWord}`}>
            {sounds.map((s, i) =>
              s.kind === 'separator' ? (
                <span key={i} className="w-3" aria-hidden="true" />
              ) : (
                <SoundTile key={i} sound={s} lit={shown === i || shown === -1} onTap={() => playOne(i)} />
              ),
            )}
          </div>
          <SoundSlider
            word={a.frenchWord}
            sounds={sounds}
            rowRef={rowRef}
            canSpeak={canSpeak}
            speak={speak}
            onLit={setSlideLit}
            onEnd={() => onSuccess()}
          />
        </div>
        <p className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-bold text-ink-soft">
          <span><span className="text-mred">■</span> voyelle</span>
          <span><span className="text-ink">■</span> consonne</span>
          {sounds.some((s) => s.kind === 'silent') && <span><span className="text-ink/30">■</span> lettre muette, on ne la lit pas</span>}
        </p>
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={readWithMe}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-bold text-cream shadow-md active:scale-95"
          >
            <span aria-hidden="true">👉</span> Lire avec moi, son par son
          </button>
        </div>
      </Stage>
      <SoundReminders activity={a} library={library} canSpeak={canSpeak} speak={speak} />
      <ParentTip>
        On lit les <strong>sons</strong>, pas le nom des lettres : on dit « mmm », pas « èm ». Glisse ton doigt sous chaque son
        (ou fais rouler la boule rouge sous le mot), puis colle-les ensemble pour dire le mot.
        {canSpeak && ' Touche un son pour l’entendre.'}
      </ParentTip>
      {/y/i.test(a.frenchWord) && (
        <Link
          href="/app/sons/y"
          className="mt-4 flex items-center justify-between gap-3 rounded-3xl bg-[#F1E9F8] px-5 py-4 font-bold text-mpurple ring-1 ring-mpurple/10"
        >
          <span>
            <span aria-hidden="true">🔤 </span>Le Y est un son piège ! Voir la leçon spéciale du Y
          </span>
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </>
  );
}

/**
 * "Glisse sous le mot", like the finger a parent slides under the letters:
 * the child drags the ball from left to right, each sound lights up and is
 * heard as the ball passes under it, and the end of the track reads the whole
 * word. Keyboard arrows step through the sounds.
 *
 * Only the first pass says the sounds. After that they are muted and the
 * child says them (a mouth shows it's their turn); the end still reads the
 * whole word, and the replay button brings the voice back.
 */
function SoundSlider({
  word,
  sounds,
  rowRef,
  canSpeak,
  speak,
  onLit,
  onEnd,
}: {
  word: string;
  sounds: Sound[];
  rowRef: React.RefObject<HTMLDivElement | null>;
  canSpeak: boolean;
  speak: BodyProps['speak'];
  onLit: (i: number | null | undefined) => void;
  /** The ball reached the end: the whole word was read. */
  onEnd?: () => void;
}) {
  // Tiles in reading order (separators are not tiles), as indexes into `sounds`.
  const tiles = sounds.map((s, i) => ({ s, i })).filter(({ s }) => s.kind !== 'separator');
  const railRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(0); // 0..1 along the rail
  const [dragging, setDragging] = useState(false);
  const [done, setDone] = useState(false);
  // Last step reached: -1 before the first sound, tiles.length = the whole word.
  const at = useRef(-1);
  const [step, setStep] = useState(-1);
  const release = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Passes that reached the end; from the second one, the child says the sounds.
  const [passes, setPasses] = useState(0);
  const muted = passes > 0;

  useEffect(() => () => { if (release.current) clearTimeout(release.current); }, []);

  // Where each tile sits along the rail (its centre, 0..1). Wrapped words fall
  // back to even steps, since the rail is a single line.
  const stops = () => {
    const rail = railRef.current?.getBoundingClientRect();
    const els = Array.from(rowRef.current?.querySelectorAll<HTMLElement>(':scope > button') ?? []);
    const even = tiles.map((_, k) => 0.08 + ((k + 0.5) / tiles.length) * 0.8);
    if (!rail || rail.width === 0 || els.length !== tiles.length) return even;
    const rects = els.map((el) => el.getBoundingClientRect());
    if (rects.some((r) => Math.abs(r.top - rects[0].top) > 4)) return even;
    return rects.map((r) => Math.min(0.94, Math.max(0, (r.left + r.width / 2 - rail.left) / rail.width)));
  };

  // Step k: -1 start, 0..n-1 a sound, n the whole word.
  const enter = (k: number) => {
    if (k === at.current) return;
    at.current = k;
    setStep(Math.max(-1, k));
    if (k < 0) {
      onLit(null);
      return;
    }
    if (k >= tiles.length) {
      onLit(-1);
      setDone(true);
      setPasses((n) => n + 1);
      if (canSpeak) speak(word, 0.8);
      onEnd?.();
      return;
    }
    const { s, i } = tiles[k];
    onLit(i);
    if (canSpeak && !muted && s.kind !== 'silent' && s.key) speak(SOUNDS[s.key].say, 0.7, s.key);
  };

  // The ball lights a tile once its centre reaches the tile's left half.
  const stepAt = (p: number, st = stops()) => {
    if (p >= 0.97) return tiles.length;
    let k = -1;
    st.forEach((c, j) => {
      const prev = j === 0 ? 0 : st[j - 1];
      if (p >= c - (c - prev) / 2) k = j;
    });
    return k;
  };

  const move = (clientX: number) => {
    const r = railRef.current!.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    setPos(p);
    enter(stepAt(p));
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (release.current) clearTimeout(release.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setDone(false);
    at.current = -2;
    move(e.clientX);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) move(e.clientX);
  };
  const onUp = () => {
    if (!dragging) return;
    setDragging(false);
    // The ball rolls back to the start; the word stays lit a moment if read.
    setPos(0);
    at.current = -1;
    setStep(-1);
    const reached = done;
    release.current = setTimeout(() => {
      onLit(undefined);
      setDone(false);
    }, reached ? 1400 : 300);
  };

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const cur = Math.max(-1, at.current);
    let k: number;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') k = Math.min(tiles.length, cur + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') k = Math.max(-1, cur - 1);
    else if (e.key === 'Home') k = -1;
    else if (e.key === 'End') k = tiles.length;
    else return;
    e.preventDefault();
    if (release.current) clearTimeout(release.current);
    const st = stops();
    setPos(k < 0 ? 0 : k >= tiles.length ? 1 : st[k]);
    setDone(k >= tiles.length);
    enter(k);
  };

  const valueText =
    step < 0 ? 'Début du mot' : step >= tiles.length ? `Le mot entier : ${word}` : tiles[step].s.kind === 'silent' ? `${tiles[step].s.text}, lettre muette` : `Son ${SOUNDS[tiles[step].s.key]?.hint ?? tiles[step].s.text}`;

  return (
    <>
    <div
      role="slider"
      tabIndex={0}
      aria-label="Glisse sous le mot pour lire les sons"
      aria-valuemin={0}
      aria-valuemax={tiles.length + 1}
      aria-valuenow={step + 1}
      aria-valuetext={valueText}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKey}
      onBlur={() => {
        if (dragging) return;
        at.current = -1;
        setStep(-1);
        setPos(0);
        setDone(false);
        onLit(undefined);
      }}
      className="relative mt-4 h-14 cursor-grab touch-none select-none rounded-full outline-none focus-visible:ring-4 focus-visible:ring-mamber/60 active:cursor-grabbing"
      style={{ touchAction: 'none' }}
    >
      {/* The rail, inset by the ball's radius so the ball stays inside. */}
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
    {muted && canSpeak && (
      <div className="animate-rise mt-2 flex items-center justify-center gap-2" aria-live="polite">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-extrabold text-mpurple ring-1 ring-mpurple/20">
          <KidIcon name="dire" className="h-6 w-6" />
          {YOUR_TURN}
        </span>
        <button
          type="button"
          onClick={() => setPasses(0)}
          aria-label="Réentendre les sons"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-ink/15 active:scale-95"
        >
          <KidIcon name="rejouer" className="h-6 w-6" />
        </button>
      </div>
    )}
    </>
  );
}

// A stable "shuffle" (same order on every render): sort by a small hash.
function scramble<T>(items: T[], seed: string): T[] {
  const hash = (t: string) => Array.from(t).reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7);
  const out = items.map((item, i) => ({ item, k: hash(`${seed}-${i}`) }));
  out.sort((a, b) => a.k - b.k);
  // Never hand back the right order: that would give the answer away.
  if (out.length > 1 && out.every((x, i) => items[i] === x.item)) out.push(out.shift()!);
  return out.map((x) => x.item);
}

/**
 * "Construis le mot": the sounds of the word, mixed up. The child taps them
 * in the right order to rebuild the word (silent letters included — we write
 * them even if we don't hear them). A hint plays the next sound. A wrong tile
 * shakes and the voice says « Écoute encore » ; after two wrong tries on the
 * same sound, a hand points at the right tile.
 */
function BuildTiles({ activity: a, canSpeak, speak, onDone }: { activity: Activity; canSpeak: boolean; speak: BodyProps['speak']; onDone?: () => void }) {
  const sounds = wordSounds(a.frenchWord, a.graphemes).filter((x) => x.kind !== 'separator');
  const pool = scramble(sounds.map((sound, i) => ({ sound, i })), a.frenchWord);
  const [placed, setPlaced] = useState<number[]>([]); // pool indexes, in slot order
  const [wrong, setWrong] = useState<number | null>(null);
  const tries = useTries();
  const done = placed.length === sounds.length;
  const next = sounds[placed.length];
  const label = (x: Sound) => x.text.toLocaleLowerCase('fr');
  const fits = (x: Sound) => Boolean(next) && label(x) === label(next) && (x.kind === 'silent') === (next.kind === 'silent');
  // The tile the hand shows: the first free one that fits the next slot.
  const handOn = tries.hand(String(placed.length)) ? pool.findIndex(({ sound }, p) => !placed.includes(p) && fits(sound)) : -1;

  const tap = (p: number) => {
    if (done || placed.includes(p)) return;
    const tile = pool[p].sound;
    if (fits(tile)) {
      const nowPlaced = [...placed, p];
      setPlaced(nowPlaced);
      setWrong(null);
      tries.reset();
      if (nowPlaced.length === sounds.length) {
        if (canSpeak) speak(a.frenchWord);
        playChime();
        onDone?.();
      } else if (tile.key && canSpeak) {
        speak(SOUNDS[tile.key].say, 0.7, tile.key);
      }
    } else {
      setWrong(p);
      tries.miss(String(placed.length), p);
      if (canSpeak) speak(TRY_AGAIN, 0.85);
    }
  };

  const hint = () => {
    if (!next) return;
    if (next.kind === 'silent' || !next.key) setWrong(-1);
    else if (canSpeak) speak(SOUNDS[next.key].say, 0.6, next.key);
  };

  return (
    <>
      <p className="mb-4 font-bold text-ink-soft">Remets les sons dans l’ordre pour écrire le mot.</p>
      {/* Slots */}
      <div className="flex flex-wrap justify-center gap-1.5" aria-live="polite">
        {sounds.map((x, i) => {
          const filled = i < placed.length;
          return (
            <span
              key={i}
              className={`flex h-16 min-w-12 items-center justify-center rounded-2xl px-2 font-display text-3xl font-bold ${
                filled
                  ? `animate-pop bg-white ring-1 ring-ink/10 ${x.kind === 'silent' ? 'text-ink/30' : x.kind === 'vowel' ? 'text-mred' : 'text-ink'}`
                  : i === placed.length
                    ? 'border-2 border-dashed border-[#993556] bg-white/60'
                    : 'border-2 border-dashed border-ink/15'
              }`}
            >
              {filled ? label(x) : ''}
            </span>
          );
        })}
      </div>

      {done ? (
        <p className="animate-rise mt-6 font-display text-2xl font-bold text-[#2D9B6F]">Bravo, tu as épelé « {a.frenchWord.toLocaleLowerCase('fr')} » ! 🎉</p>
      ) : (
        <>
          {/* Mixed-up sounds */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {pool.map(({ sound: x }, p) =>
              placed.includes(p) ? (
                <span key={p} className="h-16 min-w-12 rounded-2xl bg-ink/5" aria-hidden="true" />
              ) : (
                <button
                  key={`${p}-${tries.shake(p)}`}
                  type="button"
                  onClick={() => tap(p)}
                  aria-label={x.kind === 'silent' ? `${label(x)}, lettre muette` : `Son ${SOUNDS[x.key].hint}, écrit ${label(x)}`}
                  className={`relative flex h-16 min-w-12 flex-col items-center justify-center rounded-2xl bg-white px-2 shadow-[0_4px_0_rgba(26,26,26,0.15)] ring-1 ring-ink/10 transition-transform active:translate-y-1 active:shadow-none ${
                    wrong === p ? 'animate-shake ring-2 ring-mred' : ''
                  } ${handOn === p ? 'ring-4 ring-mamber' : ''}`}
                >
                  {handOn === p && <HintHand />}
                  <span className={`font-display text-3xl font-bold leading-none ${x.kind === 'silent' ? 'text-ink/30' : x.kind === 'vowel' ? 'text-mred' : 'text-ink'}`}>
                    {label(x)}
                  </span>
                  {x.kind === 'silent' && <span className="text-[10px] font-extrabold text-ink/30">muette</span>}
                </button>
              ),
            )}
          </div>
          {wrong !== null && (
            <p className="mt-3 text-sm font-bold text-mred" aria-live="polite">
              {wrong === -1 ? 'Celle-là ne s’entend pas : c’est la lettre muette !' : 'Pas encore celui-là… écoute bien le mot !'}
            </p>
          )}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {canSpeak && (
              <button type="button" onClick={() => speak(a.frenchWord, 0.6)} className="min-h-11 rounded-full bg-white px-4 font-bold text-ink ring-1 ring-ink/15">
                🔈 Le mot
              </button>
            )}
            <button type="button" onClick={hint} className="min-h-11 rounded-full bg-mamber/90 px-4 font-extrabold text-ink">
              💡 Quel son vient ensuite ?
            </button>
          </div>
        </>
      )}
    </>
  );
}

function BuildWord({ step, activity: a, canSpeak, speak, onSuccess }: { step: StepDef; activity: Activity; canSpeak: boolean; speak: BodyProps['speak']; onSuccess: BodyProps['onSuccess'] }) {
  return (
    <>
      <Stage tint={step.tint}>
        <BuildTiles activity={a} canSpeak={canSpeak} speak={speak} onDone={() => onSuccess(true)} />
      </Stage>
      <ParentTip>
        Ton enfant dit chaque son à voix haute en le touchant (« sss », « ooo »…). Les lettres muettes s’écrivent mais ne s’entendent pas : elles gardent quand même leur place dans le mot.
      </ParentTip>
    </>
  );
}

/**
 * Writing: the word in dotted school cursive (or in capitals) on Seyès paper;
 * the child goes over it with a finger or stylus, then copies it on real
 * paper. "Feuille blanche" drops the model to write or draw freely.
 */
function TraceWord({ step, activity: a, onSuccess, draw = false }: { step: StepDef; activity: Activity; onSuccess: BodyProps['onSuccess']; draw?: boolean }) {
  const canvas = useRef<DrawingCanvasHandle>(null);
  const [strokes, setStrokes] = useState(0);
  const [bravo, setBravo] = useState(false);
  // First over the dotted model, then from memory.
  const [withModel, setWithModel] = useState(true);
  // « Dessiner » (level 1) opens on the blank page; « Écrire » on the dotted word.
  const [mode, setMode] = useWritingMode(draw ? 'blanc' : 'minuscules');
  // Cursive is taught in lowercase; capitals in the base would read oddly.
  const model = writingModel(mode, a.frenchWord);
  const free = mode === 'blanc';
  const restart = (withGuide: boolean) => {
    canvas.current?.clear();
    setBravo(false);
    setWithModel(withGuide);
  };
  const pickMode = (next: WritingMode) => {
    if (next === mode) return;
    restart(true);
    setMode(next);
  };
  return (
    <>
      <WritingModePicker mode={mode} onChange={pickMode} accent={step.accent} />
      <div className="overflow-hidden rounded-3xl ring-1 ring-ink/10" style={{ backgroundColor: step.tint }}>
        <DrawingCanvas
          ref={canvas}
          height={260}
          paper={model.paper}
          lineGap={16}
          guideText={withModel ? model.text : undefined}
          guideFont={model.font}
          size={9}
          onChange={setStrokes}
        />
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => canvas.current?.undo()}
          disabled={strokes === 0}
          className="min-h-11 rounded-full bg-white px-4 font-bold text-ink ring-1 ring-ink/15 disabled:opacity-40"
        >
          ↶ Annuler
        </button>
        <button
          type="button"
          onClick={() => restart(withModel)}
          disabled={strokes === 0}
          className="min-h-11 rounded-full bg-white px-4 font-bold text-ink ring-1 ring-ink/15 disabled:opacity-40"
        >
          🗑️ Recommencer
        </button>
        <button
          type="button"
          onClick={() => {
            setBravo(true);
            onSuccess();
          }}
          disabled={strokes === 0}
          className="min-h-11 rounded-full bg-[#2D9B6F] px-5 font-extrabold text-cream shadow-md disabled:opacity-40"
        >
          ✓ J’ai fini
        </button>
      </div>
      {!withModel && !free && (
        <p className="mt-3 text-center text-sm font-bold text-ink-soft">
          Sans modèle, de mémoire !{' '}
          <button type="button" onClick={() => restart(true)} className="font-extrabold text-[#2D9B6F] underline underline-offset-4">
            Revoir le modèle
          </button>
        </p>
      )}
      {bravo && (
        <div className="animate-rise mt-3 text-center" aria-live="polite">
          <p className="font-display text-xl font-bold text-[#2D9B6F]">
            {free ? 'Bravo, quelle belle page ! 🎨' : withModel ? 'Bravo, quel bel effort ! ✨' : 'Écrit tout seul, de mémoire ! 🌟'}
          </p>
          {withModel && !free && (
            <button
              type="button"
              onClick={() => restart(false)}
              className="mt-3 min-h-12 rounded-full bg-ink px-5 font-extrabold text-cream shadow-md active:scale-95"
            >
              ✍️ Maintenant sans modèle
            </button>
          )}
        </div>
      )}
      <Materials items={['Une feuille blanche', 'Un crayon ou un feutre']} />
      {draw ? (
        <ParentTip>
          Ton enfant dessine le mot du jour comme il l’imagine, avec le doigt sur l’écran puis au crayon sur une vraie feuille.
          Demande-lui de te raconter son dessin. S’il en a envie, les minuscules ou les CAPITALES lui montrent le mot en pointillés à suivre.
        </ParentTip>
      ) : (
      <ParentTip>
        D’abord avec le doigt sur l’écran, en suivant les pointillés, puis au crayon sur une vraie feuille.
        Ton enfant peut choisir les minuscules, les CAPITALES ou la feuille blanche pour écrire librement.
        Encourage chaque essai : le but, c’est l’effort, pas la perfection.
      </ParentTip>
      )}
    </>
  );
}

/**
 * "Rappel des sons": for each sound written with several letters (eil, ou,
 * ch…) or not read the usual way (c → k), a reminder with other words of the
 * app that have it — the child recognises the sound before reading the word.
 */
function SoundReminders({ activity: a, library, canSpeak, speak }: { activity: Activity; library: WordCard[]; canSpeak: boolean; speak: BodyProps['speak'] }) {
  const tricky = trickySounds(a.frenchWord, a.graphemes);
  if (tricky.length === 0) return null;
  return (
    <section aria-labelledby="reminders-title" className="mt-5">
      <h3 id="reminders-title" className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-ink-soft">
        <span aria-hidden="true">🔁</span> Rappel des sons
      </h3>
      <ul className="flex flex-col gap-2">
        {tricky.map((s) => {
          const text = s.text.toLocaleLowerCase('fr');
          const examples = wordsWithSound(s, library, a.id);
          return (
            <li key={`${text}-${s.key}`} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-ink/10">
              <button
                type="button"
                onClick={() => canSpeak && speak(SOUNDS[s.key].say, 0.7, s.key)}
                aria-label={`Écouter le son ${SOUNDS[s.key].hint}`}
                className="flex h-14 min-w-14 flex-col items-center justify-center rounded-xl bg-[#FEF3E2] px-2 active:scale-95"
              >
                <span className={`font-display text-2xl font-bold leading-none ${s.kind === 'vowel' ? 'text-mred' : 'text-ink'}`}>{text}</span>
                <span className="text-[11px] font-extrabold text-ink-soft">« {SOUNDS[s.key].hint} »</span>
              </button>
              <p className="flex-1 text-sm leading-snug text-ink">
                <strong>{text}</strong> se lit « {SOUNDS[s.key].hint} »
                {examples.length > 0 && (
                  <>
                    , comme dans{' '}
                    {examples.map(({ card, text: spelled, at }, i) => (
                      <span key={card.id}>
                        {i > 0 && (i === examples.length - 1 ? ' et ' : ', ')}
                        <HighlightSound word={card.word} text={spelled} at={at} />
                      </span>
                    ))}
                  </>
                )}
                .
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The word in lowercase with the reminded letters in bold colour. */
/** The sound lit up where it is heard: `found` is its position (the « c » of ciel in arc-en-ciel, not of arc). */
function HighlightSound({ word, text, at: found }: { word: string; text: string; at: number }) {
  const w = word.toLocaleLowerCase('fr');
  const at = w.slice(found, found + text.length) === text ? found : w.indexOf(text);
  if (at < 0) return <strong>{w}</strong>;
  return (
    <strong>
      {w.slice(0, at)}
      <span className="text-morange-ink underline decoration-2 underline-offset-2">{w.slice(at, at + text.length)}</span>
      {w.slice(at + text.length)}
    </strong>
  );
}

/** One sound of the word: the letters on top, what to say underneath. */
function SoundTile({ sound, lit, onTap }: { sound: Sound; lit: boolean; onTap: () => void }) {
  const [pulse, setPulse] = useState(0);
  const silent = sound.kind === 'silent';
  const hint = !silent && sound.key ? SOUNDS[sound.key].hint : '';
  return (
    <button
      type="button"
      onClick={() => {
        setPulse((p) => p + 1);
        onTap();
      }}
      aria-label={silent ? `${sound.text} : lettre muette` : `Son ${hint}, écrit ${sound.text}`}
      className={`flex min-w-12 flex-col items-center rounded-2xl px-2.5 pb-1.5 pt-2 shadow-[0_3px_0_rgba(26,26,26,0.15)] ring-1 transition-all active:translate-y-0.5 active:shadow-none sm:min-w-14 sm:px-3 ${
        silent ? 'bg-white/60 ring-ink/5 shadow-none' : 'bg-white ring-ink/10'
      } ${lit ? '-translate-y-1 ring-4 ring-mamber' : ''}`}
    >
      <span
        key={pulse}
        className={`font-display text-3xl font-bold leading-none sm:text-4xl ${pulse ? 'animate-pop' : ''} ${
          silent ? 'text-ink/25' : sound.kind === 'vowel' ? 'text-mred' : 'text-ink'
        }`}
      >
        {sound.text.toLocaleLowerCase('fr')}
      </span>
      <span className={`mt-1 text-[11px] font-extrabold ${silent ? 'text-ink/30' : 'text-ink-soft'}`}>
        {silent ? 'muette' : hint}
      </span>
    </button>
  );
}

/*
 * Syllables in three moments: the child first writes how many syllables he
 * hears in the word (a box with a « ? », filled with the number tokens or the
 * keyboard), then claps them one by one to check, and only then the number is
 * revealed, next to his guess.
 */
function SyllableClap({ step, activity: a, speak, onSuccess }: { step: StepDef; activity: Activity; speak: BodyProps['speak']; onSuccess: BodyProps['onSuccess'] }) {
  // Clap the syllables as they are written in Airtable, even when they are
  // spelled differently from the word — never silently collapse to one.
  const written = syllableParts(a.syllables);
  const parts = written.length > 0 ? written : [a.frenchWord];
  const [guess, setGuess] = useState('');
  const [checking, setChecking] = useState(false);
  const [claps, setClaps] = useState<number[]>([]);
  const count = claps.length;
  const total = parts.length;
  const done = count >= total;
  const said = Number(guess);

  const clap = (i: number) => {
    speak(parts[i], 0.7);
    if (claps.includes(i)) return;
    setClaps([...claps, i]);
    if (claps.length + 1 >= total) onSuccess();
  };

  if (!checking) {
    return (
      <>
        <Stage tint={step.tint}>
          <p className="font-display text-5xl font-bold text-ink sm:text-6xl">{a.frenchWord.toLocaleLowerCase('fr')}</p>
          <label htmlFor="nb-syllabes" className="mt-6 block font-display text-2xl font-bold text-ink">
            Combien de syllabes ?
          </label>
          <input
            id="nb-syllabes"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={guess}
            placeholder="?"
            onChange={(e) => setGuess(e.target.value.replace(/\D/g, '').slice(-1))}
            className="mx-auto mt-3 block h-20 w-20 rounded-2xl bg-white text-center font-display text-5xl font-bold text-ink ring-2 ring-mteal-ink/40 placeholder:text-mteal-ink/50 focus:outline-none focus:ring-4"
          />
          <div className="mt-4 flex justify-center gap-2">
            {['1', '2', '3', '4', '5', '6'].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setGuess(n)}
                aria-pressed={guess === n}
                className={`h-12 w-12 rounded-full font-display text-2xl font-bold shadow-[0_3px_0_rgba(26,26,26,0.12)] ring-1 ring-ink/10 active:translate-y-0.5 ${guess === n ? 'bg-mteal-ink text-cream' : 'bg-white text-ink'}`}
              >
                {n}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setChecking(true)}
            disabled={!guess}
            className="mt-6 min-h-14 rounded-full bg-mteal-ink px-8 text-lg font-extrabold text-cream shadow-md active:scale-95 disabled:opacity-40"
          >
            👏 On vérifie ensemble !
          </button>
        </Stage>
        <ParentTip>Ton enfant dit le mot doucement et écrit combien de syllabes il entend. Ensuite, vous tapez dans les mains ensemble pour vérifier.</ParentTip>
      </>
    );
  }

  return (
    <>
      <Stage tint={step.tint}>
        <p className="mb-4 text-sm font-bold text-ink-soft">
          Tu as écrit <span className="font-display text-xl text-ink">{guess}</span>. On tape dans les mains pour vérifier !
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {parts.map((syl, i) => {
            const on = claps.includes(i);
            const color = SYLLABLE_COLORS[i % SYLLABLE_COLORS.length];
            return (
              <button
                key={i}
                type="button"
                onClick={() => clap(i)}
                aria-pressed={on}
                aria-label={`Syllabe ${i + 1} : ${syl}`}
                className="flex min-w-24 flex-col items-center gap-1 rounded-3xl px-5 py-4 shadow-[0_4px_0_rgba(26,26,26,0.12)] transition-all active:translate-y-1 active:shadow-none"
                style={{ backgroundColor: on ? color : '#FFFFFF', color: on ? '#FDF6EC' : color }}
              >
                <span aria-hidden="true" className={`text-2xl ${on ? 'animate-pop' : 'opacity-60'}`}>{on ? '👏' : '✋'}</span>
                <span className="font-display text-4xl font-bold">{syl}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-6 font-display text-2xl font-bold text-ink" aria-live="polite">
          {/* The number of syllables is revealed only once they have all been clapped. */}
          {!done ? (
            <>👏 {count}… ?</>
          ) : said === total ? (
            <>Tu avais dit {said} : bravo, il y a bien {total} syllabe{total > 1 ? 's' : ''} ! 🎉</>
          ) : (
            <>
              Il y a {total} syllabe{total > 1 ? 's' : ''}. Tu avais dit {said} : bien essayé, on recompte ensemble ? 👏
            </>
          )}
        </p>
        {done && (
          <button
            type="button"
            onClick={() => {
              setClaps([]);
              setChecking(false);
              setGuess('');
            }}
            className="mt-2 text-sm font-bold text-mteal-ink underline underline-offset-4"
          >
            Recommencer
          </button>
        )}
      </Stage>
      <ParentTip>Tapez dans vos mains à chaque syllabe et comptez ensemble : un, deux… Touchez les bulles pour les entendre.</ParentTip>
    </>
  );
}

/**
 * Step 1, as it works best with children. "Je lis" (a new word): show the
 * word without saying it and let the child try to read it alone. "J'écoute"
 * (a word already met): the child hears the word, spells it with the sounds
 * (aloud, with the tiles or on paper), then turns the cards to check. Either
 * way the parent then marks "alone" (counted in the progress page) or does it
 * together — only then do the pronunciation and the listen button appear.
 */
function ReadItAlone({
  step,
  activity: a,
  attempt,
  setAttempt,
  speak,
  canSpeak,
  revealed,
  onReveal,
  mode,
  onModeChange,
}: Pick<BodyProps, 'step' | 'activity' | 'attempt' | 'setAttempt' | 'speak' | 'canSpeak' | 'revealed' | 'onReveal' | 'mode' | 'onModeChange'>) {
  const listen = mode === 'ecoute';
  return (
    <>
      <Stage tint={step.tint}>
        <MysteryWord
          word={a.frenchWord}
          syllables={a.syllables}
          theme={a.theme}
          graphemes={a.graphemes}
          revealed={revealed}
          onReveal={onReveal}
          canSpeak={canSpeak}
          speak={speak}
          mode={mode}
          onModeChange={onModeChange}
          extra={
            listen && (
              <ListenTools
                activity={a}
                canSpeak={canSpeak}
                speak={speak}
                revealed={revealed}
                onSpelled={() => {
                  setAttempt('alone');
                  onReveal();
                }}
              />
            )
          }
        />
        {!revealed ? null : attempt === null ? (
          <>
            <p className="animate-rise mt-6 text-sm font-extrabold uppercase tracking-[0.14em] text-mred" style={{ animationDelay: '0.6s' }}>
              {listen ? '🧐 Alors, c’était bien écrit ?' : '👀 Lis-le tout seul !'}
            </p>
            {/* Checking is not answering: the word is said, nothing is recorded yet. */}
            {canSpeak && (
              <div className="mt-4 flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => speak(a.frenchWord, 0.8)}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 font-extrabold text-ink ring-1 ring-ink/15 active:scale-95"
                >
                  🔈 {listen ? 'Réécouter le mot' : 'On vérifie : écouter le mot'}
                </button>
                {!listen && <p className="text-sm font-bold text-ink-soft">Ton enfant lit d’abord, puis on écoute pour vérifier.</p>}
              </div>
            )}
            <div className="mx-auto mt-5 flex max-w-sm flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => setAttempt('alone')}
                className="min-h-14 flex-1 rounded-full bg-[#2D9B6F] px-4 font-extrabold text-cream shadow-md active:scale-95"
              >
                {listen ? '🎉 Bien écrit !' : '🎉 Lu tout seul !'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAttempt('together');
                  if (canSpeak) speak(a.frenchWord);
                }}
                className="min-h-14 flex-1 rounded-full bg-white px-4 font-extrabold text-ink ring-1 ring-ink/15 active:scale-95"
              >
                {listen ? '🤝 Presque ! On regarde ensemble' : '🤝 On le lit ensemble'}
              </button>
            </div>
          </>
        ) : (
          <div className="animate-rise">
            <p
              className={`mt-4 font-display text-xl font-bold ${attempt === 'alone' ? 'text-[#2D9B6F]' : 'text-[#1D6FA4]'}`}
              aria-live="polite"
            >
              {attempt === 'alone'
                ? listen
                  ? 'Bravo, tu l’as écrit tout seul ! 🌟'
                  : 'Bravo, tu l’as lu tout seul ! 🌟'
                : listen
                  ? '🤝 On regarde ensemble : écoute le mot et compare lettre par lettre.'
                  : '🤝 On le lit ensemble : écoute le mot, puis redis-le.'}
            </p>
            {a.pronunciation && <p className="mt-3 text-lg italic text-mpurple">{a.pronunciation}</p>}
            <div className="mt-4 flex justify-center">
              <SpeakButton text={a.frenchWord} label="Écouter le mot" tone={attempt === 'alone' ? 'soft' : 'solid'} />
            </div>
            {/* A wrong tap must not stick: the parent can answer again. */}
            <button
              type="button"
              onClick={() => setAttempt(null)}
              className="mt-4 min-h-11 rounded-full px-4 text-sm font-bold text-ink-soft underline underline-offset-4 hover:text-ink"
            >
              ↩ Changer ma réponse
            </button>
          </div>
        )}
      </Stage>
      <ParentTip>
        {listen ? (
          <>
            Ton enfant connaît déjà ce mot : cette fois, il l’<strong>écoute</strong> et l’écrit avec le doigt sur l’ardoise, en disant les sons
            (« sss », « ooo »…), ou il l’épelle avec les étiquettes. Quand il vérifie, son mot reste affiché juste sous les cartes pour comparer.
          </>
        ) : (
          <>
            Laisse ton enfant toucher les cartes. Une fois le mot découvert, <strong>ne le dis pas</strong> : il essaie de le lire tout seul.
            Ensuite, « On vérifie » dit le mot, et tu choisis : lu tout seul, ou on le lit ensemble (tu peux changer ta réponse).
            S’il bloque, les indices aident : les syllabes et les sons viennent juste après.
          </>
        )}
      </ParentTip>
      {a.culturalNote && (
        <aside className="mt-4 rounded-2xl border-2 border-dashed border-mamber/70 bg-[#FFF8EC] p-4">
          <p className="mb-1 text-xs font-extrabold uppercase tracking-widest text-morange-ink">🌍 Le savais-tu ?</p>
          <p className="leading-relaxed text-ink">{a.culturalNote}</p>
        </aside>
      )}
    </>
  );
}

/**
 * « J'écoute »: what the child spells the heard word with. The slate (write
 * with a finger, the default) or the sound tiles. The slate stays on screen
 * once the cards are turned, right under them, so the child compares his own
 * word with the model instead of keeping a sheet of paper next to the phone.
 */
function ListenTools({
  activity: a,
  canSpeak,
  speak,
  revealed,
  onSpelled,
}: {
  activity: Activity;
  canSpeak: boolean;
  speak: BodyProps['speak'];
  revealed: boolean;
  /** The word was rebuilt with the tiles: the cards turn. */
  onSpelled: () => void;
}) {
  const canvas = useRef<DrawingCanvasHandle>(null);
  const [tool, setTool] = useState<'ardoise' | 'etiquettes'>('ardoise');
  const [strokes, setStrokes] = useState(0);
  // Checked without writing on the slate (tiles, or real paper): nothing to compare.
  if (revealed && strokes === 0) return null;
  const slate = revealed || tool === 'ardoise';
  return (
    <div className="mt-5">
      {revealed ? (
        <p className="mb-2 text-sm font-extrabold uppercase tracking-[0.14em] text-ink-soft">✍️ Ton mot : compare avec les cartes</p>
      ) : (
        <div role="radiogroup" aria-label="Comment écrire le mot" className="mx-auto mb-3 flex w-fit rounded-full bg-white p-1 ring-1 ring-ink/10">
          {(
            [
              ['ardoise', '✍️ J’écris ici'],
              ['etiquettes', '🔤 Les étiquettes'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={tool === value}
              onClick={() => setTool(value)}
              className={`min-h-11 rounded-full px-4 text-sm font-extrabold transition-colors ${tool === value ? 'bg-ink text-cream shadow-sm' : 'text-ink-soft hover:text-ink'}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {/* Kept mounted (only hidden) so the writing survives a look at the tiles. */}
      <div className={slate ? '' : 'hidden'}>
        <div className={`overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10 ${revealed ? 'pointer-events-none' : ''}`}>
          <DrawingCanvas ref={canvas} height={170} paper="seyes" lineGap={14} size={7} onChange={setStrokes} />
        </div>
        {!revealed && (
          <div className="mt-2 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => canvas.current?.undo()}
              disabled={strokes === 0}
              className="min-h-11 rounded-full bg-white px-4 font-bold text-ink ring-1 ring-ink/15 disabled:opacity-40"
            >
              ↶ Annuler
            </button>
            <button
              type="button"
              onClick={() => canvas.current?.clear()}
              disabled={strokes === 0}
              className="min-h-11 rounded-full bg-white px-4 font-bold text-ink ring-1 ring-ink/15 disabled:opacity-40"
            >
              🗑️ Effacer
            </button>
          </div>
        )}
      </div>
      {!revealed && tool === 'etiquettes' && (
        <div className="animate-rise rounded-3xl bg-white/70 p-4 ring-1 ring-ink/5">
          <BuildTiles activity={a} canSpeak={canSpeak} speak={speak} onDone={onSpelled} />
        </div>
      )}
    </div>
  );
}

/** Optional step: talk about the word with the child, and/or do the activity. */
function TalkAndDo({ activity: a, accent }: { activity: Activity; accent: string }) {
  const written = a.questions
    .split('\n')
    .map((q) => q.replace(/^[-•\d.)\s]+/, '').trim())
    .filter(Boolean);
  const word = a.frenchWord.toLocaleLowerCase('fr');
  const questions = written.length
    ? written
    : [
        `Est-ce que tu as déjà vu « ${word} » ? Où ça ?`,
        `Qu’est-ce que tu sais sur « ${word} » ?`,
        `Invente une petite phrase avec le mot « ${word} ».`,
      ];
  const hasActivity = Boolean(a.activityTitle || a.activitySteps || a.materials);
  return (
    <>
      <p className="mb-4 rounded-2xl bg-sand/60 px-4 py-3 text-sm font-bold text-ink-soft">
        Étape facultative : on discute, on fait l’activité… ou on passe directement à la chanson. C’est ton enfant qui choisit !
      </p>
      <section aria-labelledby="talk-title" className="rounded-3xl p-4 sm:p-5" style={{ backgroundColor: '#E4F0F8' }}>
        <h3 id="talk-title" className="mb-3 font-display text-lg font-bold text-ink">💬 Des questions pour en parler</h3>
        <ul className="flex flex-col gap-2">
          {questions.map((q) => (
            <li key={q} className="rounded-2xl bg-white px-4 py-3 leading-relaxed text-ink">{q}</li>
          ))}
        </ul>
      </section>
      {hasActivity && (
        <section className="mt-5">
          <h3 className="font-display text-lg font-bold text-ink">🎯 {a.activityTitle || 'Une petite activité'}</h3>
          <ActivitySteps activity={a} accent={accent} />
        </section>
      )}
    </>
  );
}

function ActivitySteps({ activity: a, accent }: { activity: Activity; accent: string }) {
  const steps = a.activitySteps
    ? a.activitySteps
        // Steps come one per line, or on one line separated by " | ".
        .split(/\n|\s\|\s/)
        .map((s) => s.replace(/^\d+[.)]\s*/, '').trim())
        .filter(Boolean)
    : [];
  const materials = a.materials
    ? a.materials.split(/\n|,|;|•/).map((m) => m.replace(/^[-–]\s*/, '').trim()).filter(Boolean)
    : [];
  const [checked, setChecked] = useState<number[]>([]);
  const toggle = (i: number) => setChecked((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));

  return (
    <>
      {materials.length > 0 && <Materials items={materials} />}
      {steps.length > 0 && (
        <ol className="mt-5 flex flex-col gap-3">
          {steps.map((s, i) => {
            const on = checked.includes(i);
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-pressed={on}
                  className={`flex w-full items-start gap-4 rounded-2xl p-4 text-left ring-1 transition-colors ${on ? 'bg-[#E5F4EC] ring-[#2D9B6F]/30' : 'bg-cream ring-ink/5 hover:bg-sand'}`}
                >
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-extrabold"
                    style={{ backgroundColor: on ? '#2D9B6F' : accent, color: '#FDF6EC' }}
                  >
                    {on ? '✓' : i + 1}
                  </span>
                  <span className={`pt-1 leading-relaxed text-ink ${on ? 'opacity-60 line-through decoration-ink/30' : ''}`}>{s}</span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
      {steps.length > 0 && (
        <p className="mt-3 text-center text-sm text-ink-soft">Touche une étape quand elle est faite.</p>
      )}
    </>
  );
}

/* ───────────────────────── Finish ───────────────────────── */

const CONFETTI_COLORS = ['#E63946', '#F4A340', '#2EC4B6', '#5B1F8C', '#E6197A'];

type Piece = { left: number; delay: number; duration: number; color: string; drift: number; size: number };

function FinishCard({
  activity: a,
  library,
  readAlone,
  spelledAlone,
  headingRef,
  childMode,
  speak,
  canSpeak,
  review,
  trialOffer,
}: {
  trialOffer: TrialOfferKind | null;
  activity: Activity;
  library: WordCard[];
  readAlone: boolean;
  spelledAlone: boolean;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  childMode: boolean;
  speak: BodyProps['speak'];
  canSpeak: boolean;
  review: ReturnType<typeof useReviewChoice>;
}) {
  // Read once when this card mounts (client only — it only renders after a click).
  const [done, setDone] = useState(() => isCompletedToday(a.id));
  const [streak, setStreak] = useState(() => currentStreak());
  const [confetti, setConfetti] = useState<Piece[]>([]);

  const complete = () => {
    markCompleted({
      id: a.id,
      word: a.frenchWord,
      level: a.difficulty,
      theme: a.theme,
      sounds: [...new Set(wordSounds(a.frenchWord, a.graphemes).filter((x) => x.key).map((x) => x.key))],
      readAlone,
      spelledAlone,
    });
    markWordDoneToday(a.id);
    setDone(true);
    setStreak(currentStreak());
    if (childMode) speak(wordsDoneToday().length >= wordsPerDay() ? DAY_DONE : ANOTHER_WORD, 0.85);
    // Cleared once the longest piece has landed (delay 0.6 s + duration 3.8 s).
    window.setTimeout(() => setConfetti([]), 4600);
    setConfetti(
      Array.from({ length: 48 }, () => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        duration: 2.2 + Math.random() * 1.6,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        drift: (Math.random() - 0.5) * 160,
        size: 6 + Math.random() * 8,
      })),
    );
  };

  return (
    <section aria-labelledby="finish-heading" className="animate-rise overflow-hidden rounded-[28px] bg-white text-center shadow-[0_10px_40px_-12px_rgba(26,26,26,0.18)] ring-1 ring-ink/5">
      {/* Portalled to <body>: the card's rise animation leaves a transform on it,
          which would pin "fixed" pieces to the card instead of the screen. */}
      {confetti.length > 0 &&
        createPortal(
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
            {confetti.map((p, i) => (
              <span
                key={i}
                className="confetti-piece absolute top-0 rounded-sm"
                style={{
                  left: `${p.left}%`,
                  width: p.size,
                  height: p.size * 0.6,
                  backgroundColor: p.color,
                  animation: `mounas-confetti ${p.duration}s ${p.delay}s ease-in forwards`,
                  ['--drift' as string]: `${p.drift}px`,
                }}
              />
            ))}
          </div>,
          document.body,
        )}
      <div className="h-2 bg-gradient-to-r from-mred via-mamber to-mteal" />
      <div className="p-6 sm:p-10">
        {!done ? (
          <>
            <p className="text-5xl" aria-hidden="true">🙌</p>
            <h2 id="finish-heading" ref={headingRef} tabIndex={-1} className="mt-3 font-display text-3xl font-bold text-ink outline-none">
              Vous avez fini !
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-ink-soft">
              Bravo à vous deux pour ces 10 minutes autour du mot{' '}
              <SyllableWord word={a.frenchWord} syllables={a.syllables} className="font-display font-bold" />.
            </p>
            <button
              type="button"
              onClick={complete}
              className="mt-7 min-h-14 w-full max-w-sm rounded-full bg-mred px-6 text-lg font-extrabold text-cream shadow-lg transition-transform hover:bg-mred-dark active:scale-[0.98]"
            >
              ✓ On l’a fait ensemble !
            </button>
          </>
        ) : (
          <>
            <div className="animate-badge mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-mamber to-[#F7C26B] text-6xl shadow-[0_8px_0_#D98A22]" aria-hidden="true">
              ⭐
            </div>
            <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.18em] text-morange-ink">Badge gagné</p>
            <h2 id="finish-heading" ref={headingRef} tabIndex={-1} className="mt-1 font-display text-3xl font-bold text-ink outline-none">
              {a.badgeName || `Le mot « ${a.frenchWord} »`}
            </h2>
            {streak > 0 && (
              <p className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-[#FFF1E0] px-4 py-2 font-bold text-morange-ink">
                <span aria-hidden="true">🔥</span>
                {streak === 1 ? 'Premier jour ! Reviens demain pour continuer.' : `${streak} jours de suite — bravo !`}
              </p>
            )}
            {trialOffer && <TrialOffer kind={trialOffer} />}
            {childMode && <AnotherWord activity={a} library={library} />}
            <div className="mx-auto mt-6 max-w-sm">
              <ReviewOption key="fin" {...review} library={library} canSpeak={canSpeak} speak={speak} where="fin" />
            </div>
            <NextWords activity={a} library={library} />
            <div className="mx-auto mt-8 flex max-w-sm flex-col gap-3">
              <Link
                href="/app/progres"
                className="flex min-h-12 items-center justify-center rounded-full bg-[#FFF1E0] px-6 font-bold text-morange-ink hover:bg-mamber/30"
              >
                📊 Voir nos progrès
              </Link>
              <Link
                href="/app/select"
                className="flex min-h-14 items-center justify-center rounded-full bg-ink px-6 text-lg font-extrabold text-cream shadow-md active:scale-[0.98]"
              >
                🎲 Choisir un autre mot
              </Link>
              <Link
                href="/app/dictee"
                className="flex min-h-12 items-center justify-center rounded-full bg-mteal-light px-6 font-bold text-[#115E59] hover:bg-mteal/30"
              >
                📒 Faire une petite dictée
              </Link>
              <Link
                href="/app/calcul"
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F1E9F8] px-6 font-bold text-mpurple hover:bg-mpurple/15"
              >
                <CalculIcon /> Faire du calcul
              </Link>
              <Link
                href="/app"
                className="flex min-h-12 items-center justify-center rounded-full px-6 font-bold text-ink ring-1 ring-ink/15 hover:bg-sand"
              >
                Retour à l’accueil
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export type TrialOfferKind = 'demo' | 'visitor';

/**
 * Right after the badge, when the parent has just seen their child play:
 * the moment to offer the free trial (demo families and visitors only).
 */
function TrialOffer({ kind }: { kind: TrialOfferKind }) {
  return (
    <>
      {/* Google Play app: no price nor outside payment (src/lib/android.ts). */}
      <Link
        href="/app/rejoindre"
        className="android-only mx-auto mt-8 flex min-h-14 max-w-sm items-center justify-center rounded-full bg-mpurple px-6 text-center text-lg font-extrabold text-cream shadow-lg active:scale-[0.98]"
      >
        Ton enfant a aimé ? Essai gratuit, {TRIAL_DAYS} jours 💜
      </Link>
      <div className="buy-only">
        <WebTrialOffer kind={kind} />
      </div>
    </>
  );
}

function WebTrialOffer({ kind }: { kind: TrialOfferKind }) {
  const expo = useExpoVisit();
  if (expo) return <ExpoOffer className="mx-auto mt-8 max-w-sm" title="Votre enfant a aimé ? Votre offre de lancement vous attend" />;
  return (
    <section aria-labelledby="trial-title" className="mx-auto mt-8 max-w-sm rounded-[28px] bg-mpurple p-6 text-left text-cream shadow-lg">
      <h3 id="trial-title" className="font-display text-2xl font-bold leading-tight">
        Ton enfant a aimé ? Continue chaque jour 💜
      </h3>
      <p className="mt-2 text-sm text-cream/90">
        Un nouveau mot chaque jour, la dictée, le calcul, les missions et le suivi de ses progrès.
      </p>
      <a
        href={STRIPE_PAYMENT_LINK}
        className="mt-5 flex min-h-14 items-center justify-center rounded-full bg-cream px-6 text-center text-lg font-extrabold text-mpurple shadow-md active:scale-[0.98]"
      >
        Commencer l’essai gratuit
      </a>
      <p className="mt-3 text-center text-xs font-semibold text-cream/90">
        {TRIAL_DAYS} jours gratuits · 0 $ aujourd’hui · annule avant la fin de l’essai et rien n’est prélevé. Ensuite{' '}
        {MONTHLY_PRICE}/mois, sans engagement.
      </p>
      <p className="mt-2 text-center text-sm font-extrabold">🛡️ {GUARANTEE}</p>
      {kind === 'visitor' && (
        <Link href="/demo" className="mt-3 block text-center text-sm font-bold text-cream underline underline-offset-4">
          Ou essaie toute l’app en démo, sans inscription
        </Link>
      )}
    </section>
  );
}

/**
 * Child mode: a big ▶ to chain the next word (same sound or same family
 * first, never one already done today), up to the parent's daily number.
 * Then: « Tu as bien travaillé aujourd'hui, à demain ! ».
 */
function AnotherWord({ activity: a, library }: { activity: Activity; library: WordCard[] }) {
  const doneToday = useWordsDoneToday();
  const perDay = useWordsPerDay();
  if (doneToday.length >= perDay) {
    return (
      <p className="mx-auto mt-8 max-w-sm rounded-3xl bg-[#E5F4EC] px-5 py-4 font-display text-2xl font-bold leading-snug text-[#1F6B4C]" aria-live="polite">
        <span aria-hidden="true">🌙 </span>
        {DAY_DONE}
      </p>
    );
  }
  const current: WordCard = { id: a.id, word: a.frenchWord, level: a.difficulty, theme: a.theme, syllables: a.syllables, graphemes: a.graphemes };
  const { sameSound, sameTheme } = nextWords(current, library);
  const skip = new Set([a.id, ...doneToday]);
  const next = [...sameSound.map((x) => x.word), ...sameTheme, ...library].find((w) => !skip.has(w.id));
  if (!next) return null;
  return (
    <Link
      href={`/app/activity?id=${next.id}`}
      className="mx-auto mt-8 flex max-w-sm items-center gap-4 rounded-[28px] bg-mred-dark p-4 text-left text-cream shadow-lg active:scale-[0.98]"
    >
      <span aria-hidden="true" className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-cream text-mred shadow-[0_5px_0_rgba(26,26,26,0.18)]">
        <svg viewBox="0 0 24 24" className="ml-1.5 h-10 w-10" fill="currentColor">
          <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
        </svg>
      </span>
      <span>
        <span className="block font-display text-3xl font-bold leading-tight">{ANOTHER_WORD}</span>
        <span className="mt-1 block text-sm font-semibold text-cream/90">
          Mot {doneToday.length + 1} sur {perDay} aujourd’hui
        </span>
      </span>
    </Link>
  );
}

/** "Et maintenant ?" — words with the same sound, then words of the same theme. */
function NextWords({ activity: a, library }: { activity: Activity; library: WordCard[] }) {
  const current: WordCard = { id: a.id, word: a.frenchWord, level: a.difficulty, theme: a.theme, syllables: a.syllables, graphemes: a.graphemes };
  const { sameSound, sameTheme } = nextWords(current, library);
  if (sameSound.length === 0 && sameTheme.length === 0) return null;
  const card = (w: WordCard, note: React.ReactNode) => (
    <li key={w.id}>
      <Link
        href={`/app/activity?id=${w.id}`}
        className="flex items-center justify-between gap-3 rounded-2xl bg-cream px-4 py-3 text-left ring-1 ring-ink/5 transition-colors hover:bg-sand"
      >
        <span>
          <SyllableWord word={w.word} syllables={w.syllables} className="font-display text-xl font-bold" />
          <span className="block text-xs font-bold text-ink-soft">{note}</span>
        </span>
        <span aria-hidden="true" className="text-ink">→</span>
      </Link>
    </li>
  );
  return (
    <section aria-labelledby="next-title" className="mx-auto mt-8 max-w-sm text-left">
      <h3 id="next-title" className="mb-3 text-center font-display text-xl font-bold text-ink">Et maintenant ?</h3>
      {sameSound.length > 0 && (
        <>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-ink-soft">Avec le même son</p>
          <ul className="mb-4 flex flex-col gap-2">
            {sameSound.map(({ word, sound }) => card(word, <>le son « {SOUNDS[sound.key].hint} » · {levelLabel(word.level)}</>))}
          </ul>
        </>
      )}
      {sameTheme.length > 0 && (
        <>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-ink-soft">Dans la même famille · {a.theme}</p>
          <ul className="flex flex-col gap-2">{sameTheme.map((w) => card(w, levelLabel(w.level)))}</ul>
        </>
      )}
    </section>
  );
}
