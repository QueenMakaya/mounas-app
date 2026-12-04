import { getSession } from '@/lib/auth';
import { isDemo } from '@/lib/demo';
import { loadProgress, saveProgress } from '@/lib/family-progress';
import { parseSnapshot } from '@/lib/progress-snapshot';
import { FIRST_CHILD, isChildId, parseChildren } from '@/lib/children-registry';
import { SESSION_MAX_AGE } from '@/lib/session';
import { accountDeletedAt } from '@/lib/subscription';

/**
 * The signed-in parent's progress (src/lib/family-progress.ts), read and
 * saved by src/components/app/ProgressSync.tsx. Under /app so proxy.ts runs
 * its daily subscription re-check here too. The email always comes from the
 * signed session cookie, never from the request.
 *
 * A family can have several children (src/lib/children-registry.ts): `child`
 * says whose progress this is (the first child when absent, as before), and
 * `children` carries who the children are. `snapshot` comes back null when
 * that child's progress can't be kept in the account.
 */

const MAX_BODY = 300_000;

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) return Response.json({ error: 'not_signed_in' }, { status: 401 });
  if (isDemo(session)) return Response.json({ error: 'demo' }, { status: 403 });
  const asked = new URL(request.url).searchParams.get('child');
  if (asked !== null && !isChildId(asked)) return Response.json({ error: 'bad_request' }, { status: 400 });
  const saved = await loadProgress(session.email, asked ?? FIRST_CHILD);
  if (!saved) return Response.json({ error: 'unavailable' }, { status: 503 });
  return Response.json(saved);
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return Response.json({ error: 'not_signed_in' }, { status: 401 });
  if (isDemo(session)) return Response.json({ error: 'demo' }, { status: 403 });
  const raw = await request.text();
  if (raw.length > MAX_BODY) return Response.json({ error: 'too_large' }, { status: 413 });
  let body: { snapshot?: unknown; today?: unknown; child?: unknown; children?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: 'bad_request' }, { status: 400 });
  }
  // The parent's own calendar day, so the streak matches their clock.
  const today =
    typeof body.today === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.today) ? body.today : new Date().toISOString().slice(0, 10);
  if (body.child !== undefined && !isChildId(body.child)) return Response.json({ error: 'bad_request' }, { status: 400 });
  const saved = await saveProgress(
    session.email,
    session.customerId,
    parseSnapshot(body.snapshot),
    today,
    body.child ?? FIRST_CHILD,
    parseChildren(body.children),
    // A family with nothing saved: new, or its account was deleted. A device
    // that logged in before the deletion must not bring the progress back;
    // logging in again (a new session) starts a new account.
    async () => {
      const deletedAt = await accountDeletedAt(session.customerId);
      return deletedAt !== 'error' && deletedAt < session.exp - SESSION_MAX_AGE * 1000;
    },
  );
  if (!saved) return Response.json({ error: 'unavailable' }, { status: 503 });
  return Response.json(saved);
}
