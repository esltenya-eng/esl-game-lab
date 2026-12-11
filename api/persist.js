// Server-side persistence of generated games to Firestore (catalog_games).
//
// Browsers can no longer write to Firestore (security rules deny it -- and they
// should: open client writes let anyone store arbitrary content). Instead this
// server stores ONLY what it generated itself, using the Cloud Run service
// account via the Admin SDK (which bypasses rules).

const COLLECTION = 'catalog_games';
const MAX_SLOTS = 10;

export const slugify = (text) => text.toLowerCase().trim().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');

const seasonOf = (title) => {
  const t = title.toLowerCase();
  for (const s of ['christmas', 'halloween', 'easter', 'summer', 'winter']) if (t.includes(s)) return s;
  return '';
};

// First-writer-wins: tries baseId, baseId-2, ... up to MAX_SLOTS, one transaction per
// slot so concurrent writers cannot claim the same id. Returns the stored id, or null.
// `db` is a Firestore instance; `serverTimestamp` is injected so this stays testable.
export const persistGame = async (db, serverTimestamp, game) => {
  if (!db || !game || typeof game.game_title !== 'string' || !game.game_title.trim()) return null;
  const baseId = slugify(game.game_title);
  if (!baseId || baseId === '-') return null;

  for (let attempt = 1; attempt <= MAX_SLOTS; attempt++) {
    const id = attempt === 1 ? baseId : `${baseId}-${attempt}`;
    const ref = db.collection(COLLECTION).doc(id);
    let stored = false;
    await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (snap.exists) return;
      tx.set(ref, {
        ...game,
        id,
        source: 'generated',
        season: seasonOf(game.game_title),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      stored = true;
    });
    if (stored) return id;
  }
  return null;
};
