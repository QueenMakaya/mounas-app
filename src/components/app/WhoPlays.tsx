'use client';

import { useEffect, useRef } from 'react';
import { activeChildId, answerWho, askWhoAgain, switchChild, useChildren } from '@/lib/children';
import { avatarOf, type Child } from '@/lib/children-registry';

/*
 * « Qui joue ? »: when the app opens and the family has several children, one
 * big button per child (an animal, a colour, the first name). The child taps
 * their own and finds their own words, calcul and chess. With one child the
 * screen never shows.
 */

export const childLabel = (c: Child, index: number) => c.name || `Enfant ${index + 1}`;

export function Avatar({ child, className = 'h-12 w-12 text-2xl' }: { child: Child; className?: string }) {
  const a = avatarOf(child.avatar);
  return (
    <span aria-hidden="true" className={`flex flex-shrink-0 items-center justify-center rounded-full ${className}`} style={{ backgroundColor: a.color }}>
      {a.emoji}
    </span>
  );
}

export default function WhoPlays() {
  const { list, active, asked } = useChildren();
  const open = asked && list.length > 1;
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Another tab changed the child who plays: this tab's screens would write
  // one child's progress into the other's. Start again from the right child.
  useEffect(() => {
    const mine = activeChildId();
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'mounas_children' && activeChildId() !== mine) window.location.reload();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const pick = (id: string) => {
    const moving = id !== active;
    if (!switchChild(id)) return; // storage refused: stay on the child who was playing
    answerWho();
    // Every screen reads the progress when it opens: start them again for this child.
    if (moving) window.location.reload();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="who-title"
      // A choice is needed: Escape must not close it on the wrong child without a tap.
      onCancel={(e) => e.preventDefault()}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-cream p-0 text-ink backdrop:bg-cream"
    >
      {open && (
        <div className="mx-auto flex min-h-full max-w-xl flex-col justify-center px-5 py-10 font-body">
          <h2 id="who-title" className="text-center font-display text-4xl font-bold sm:text-5xl">
            Qui joue ?
          </h2>
          <p className="mt-2 text-center text-lg font-bold text-ink-soft">Touche ton animal.</p>
          <ul className={`mt-8 grid gap-4 ${list.length > 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
            {list.map((c, i) => {
              const a = avatarOf(c.avatar);
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => pick(c.id)}
                    className="flex w-full flex-col items-center gap-3 rounded-[32px] bg-white px-3 py-6 shadow-[0_6px_0_rgba(26,26,26,0.12)] ring-1 ring-ink/10 transition-transform active:translate-y-1 active:shadow-none"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-24 w-24 items-center justify-center rounded-full text-6xl sm:h-28 sm:w-28"
                      style={{ backgroundColor: a.color }}
                    >
                      {a.emoji}
                    </span>
                    <span className="max-w-full font-display text-2xl font-bold [overflow-wrap:anywhere] sm:text-3xl">{childLabel(c, i)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </dialog>
  );
}

/** On the home page: who is playing, and a way to hand the app to a brother or sister. */
export function ChildChip() {
  const { list, current } = useChildren();
  if (list.length < 2 || !current) return null;
  return (
    <button
      type="button"
      onClick={askWhoAgain}
      className="mb-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-white py-1 pl-1 pr-4 text-sm font-extrabold text-ink ring-1 ring-ink/10 active:scale-95"
    >
      <Avatar child={current} className="h-9 w-9 text-xl" />
      <span className="[overflow-wrap:anywhere]">{childLabel(current, list.indexOf(current))}</span>
      <span className="font-bold text-ink-soft">· changer</span>
    </button>
  );
}
