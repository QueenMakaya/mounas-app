'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { updateChild, useChildren } from '@/lib/children';
import { AVATARS, MAX_CHILDREN } from '@/lib/children-registry';
import { Avatar, childLabel } from '@/components/app/WhoPlays';
import { sevenChoices, type Choice } from '@/components/app/kid/ParentLock';

/*
 * « Les enfants » in Mon compte: one subscription for the family, up to
 * MAX_CHILDREN children. Changing a first name or an animal, and adding a
 * child, sit behind the same check as the parent space (« touche le nombre
 * sept »). A new child starts with the short /commencer questionnaire.
 */

export default function ChildrenManager() {
  const { list, active } = useChildren();
  const [unlocked, setUnlocked] = useState(false);
  const [choices, setChoices] = useState<Choice[] | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (choices && !d.open) d.showModal();
    if (!choices && d.open) d.close();
  }, [choices]);

  // Empty until the page is hydrated: the children live on the device.
  if (list.length === 0) return null;
  const full = list.length >= MAX_CHILDREN;

  return (
    <section aria-labelledby="children-title" className="mt-8 rounded-[28px] bg-white p-5 ring-1 ring-ink/10">
      <h2 id="children-title" className="font-display text-2xl font-bold text-ink">
        Les enfants
      </h2>
      <p className="mt-1 text-sm text-ink-soft">
        Un seul abonnement pour toute la famille, jusqu’à {MAX_CHILDREN} enfants. Chacun garde ses mots, son calcul et ses progrès.
      </p>

      <ul className="mt-4 flex flex-col gap-2">
        {list.map((c, i) => (
          <li key={c.id} className="rounded-2xl bg-cream p-3">
            <div className="flex items-center gap-3">
              <Avatar child={c} />
              <span className="min-w-0 flex-1">
                <span className="block font-display text-xl font-bold text-ink [overflow-wrap:anywhere]">{childLabel(c, i)}</span>
                {c.id === active && <span className="block text-xs font-bold text-ink-soft">joue en ce moment sur cet appareil</span>}
              </span>
              {unlocked && (
                <button
                  type="button"
                  onClick={() => setEditing(editing === c.id ? null : c.id)}
                  aria-expanded={editing === c.id}
                  className="min-h-11 rounded-full bg-white px-4 text-sm font-bold text-ink ring-1 ring-ink/15"
                >
                  {editing === c.id ? 'Fermer' : 'Modifier'}
                </button>
              )}
            </div>
            {unlocked && editing === c.id && (
              <div className="mt-3">
                <label htmlFor={`prenom-${c.id}`} className="block text-sm font-extrabold text-ink">
                  Son prénom
                </label>
                <input
                  id={`prenom-${c.id}`}
                  defaultValue={c.name}
                  maxLength={20}
                  autoComplete="off"
                  onBlur={(e) => {
                    if (e.target.value.trim() !== c.name) updateChild(c.id, { name: e.target.value });
                  }}
                  className="mt-1 h-12 w-full rounded-2xl bg-white px-4 font-display text-lg text-ink ring-1 ring-ink/15 focus:outline-none focus:ring-2 focus:ring-mpurple"
                />
                <p className="mt-3 text-sm font-extrabold text-ink">Son animal</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {AVATARS.map((a) => (
                    <button
                      key={a.key}
                      type="button"
                      aria-label={a.label}
                      aria-pressed={c.avatar === a.key}
                      onClick={() => updateChild(c.id, { avatar: a.key })}
                      className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl ${c.avatar === a.key ? 'ring-4 ring-ink' : 'ring-1 ring-ink/10'}`}
                      style={{ backgroundColor: a.color }}
                    >
                      <span aria-hidden="true">{a.emoji}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>

      {!unlocked ? (
        <button
          type="button"
          onClick={() => setChoices(sevenChoices())}
          className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-5 font-extrabold text-cream"
        >
          🔒 Ajouter ou modifier un enfant
        </button>
      ) : full ? (
        <p className="mt-4 rounded-2xl bg-sand/60 px-4 py-3 text-sm font-bold text-ink-soft">
          Tu as déjà {MAX_CHILDREN} enfants : c’est le maximum pour une famille.
        </p>
      ) : (
        <Link
          href="/commencer?enfant=nouveau"
          className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full bg-mpurple px-5 font-extrabold text-cream"
        >
          + Ajouter un enfant
        </Link>
      )}
      {unlocked && !full && (
        <p className="mt-2 text-center text-sm text-ink-soft">1 minute de questions pour trouver son niveau, puis son premier mot.</p>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setChoices(null)}
        aria-labelledby="children-check-title"
        className="m-auto w-[min(100%-2rem,26rem)] rounded-[28px] bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/50"
      >
        {choices && (
          <div className="p-6 text-center">
            <h3 id="children-check-title" className="font-display text-2xl font-bold">
              Espace parent
            </h3>
            <p className="mt-2 text-ink-soft">Pour continuer, touche le nombre sept.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {choices.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => {
                    setUnlocked(c.seven);
                    setChoices(null);
                  }}
                  className="min-h-16 rounded-2xl bg-cream font-display text-2xl font-bold text-ink ring-1 ring-ink/10 active:scale-95"
                >
                  {c.label}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setChoices(null)} className="mt-5 min-h-11 font-bold text-ink-soft underline underline-offset-4">
              Annuler
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
