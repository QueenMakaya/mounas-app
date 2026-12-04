'use client';

import { useEffect } from 'react';
import { DELETED_COOKIE } from '@/lib/delete-state';

/*
 * After « Supprimer mon compte »: clears what the app kept in this browser
 * (progress, children, settings). Only when the short-lived cookie set by the
 * deletion is there, so opening this address by itself erases nothing.
 */
export default function ClearDevice() {
  useEffect(() => {
    if (!document.cookie.split('; ').some((c) => c === `${DELETED_COOKIE}=1`)) return;
    try {
      const ls = window.localStorage;
      const keys: string[] = [];
      for (let i = 0; i < ls.length; i++) {
        const k = ls.key(i);
        if (k?.startsWith('mounas_')) keys.push(k);
      }
      for (const k of keys) ls.removeItem(k);
      window.sessionStorage.removeItem('mounas_who');
    } catch {
      // no storage: nothing was kept here
    }
    document.cookie = `${DELETED_COOKIE}=; path=/; max-age=0`;
  }, []);
  return null;
}
