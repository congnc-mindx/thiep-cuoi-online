// Lưu phản hồi & lời chúc bằng Firebase (Firestore + đăng nhập ẩn danh).
// Firebase chỉ được tải khi cần, nên trang đầu mở rất nhanh trên điện thoại.
//
//   rsvps/{uid}   phản hồi đầy đủ của từng khách (chỉ chủ phản hồi và admin đọc được)
//   wishes/{uid}  phần công khai: tên, lời chúc, tiết mục (ai cũng đọc được)
//
// Mỗi khách có một uid ẩn danh cố định trên máy, gửi lại thì cập nhật chứ không nhân đôi.
import { firebaseConfig } from '../config';
import { readJSON, writeJSON } from './util';

export const hasFirebase = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

const LOCAL_KEY = 'thiep-cuoi-v2-local-wishes';
const LOCAL_ID = 'thiep-cuoi-v2-local-id';

let ready;
function fb() {
  return (ready ??= (async () => {
    const [{ initializeApp }, A, F] = await Promise.all([
      import('firebase/app'), import('firebase/auth'), import('firebase/firestore'),
    ]);
    const app = initializeApp(firebaseConfig);
    return { auth: A.getAuth(app), db: F.getFirestore(app), A, F };
  })());
}

async function guest() {
  const { auth, A } = await fb();
  await auth.authStateReady();
  return auth.currentUser || (await A.signInAnonymously(auth)).user;
}

const toDate = v => (v?.toDate ? v.toDate() : v ? new Date(v) : null);

function publicPart(r) {
  const p = r.performance;
  const perf = p && p.type !== 'none' ? { type: p.type, title: p.title, eventId: p.eventId } : null;
  return { name: r.name, side: r.side, wish: r.wish, performance: perf };
}

/** Gửi hoặc cập nhật phản hồi. r = { name, side, attendance, guests, wish, performance, invitee } */
export async function submitRsvp(r) {
  if (!hasFirebase) {
    let id = readJSON(LOCAL_ID, null);
    if (!id) { id = 'local-' + Math.random().toString(36).slice(2); writeJSON(LOCAL_ID, id); }
    const pub = publicPart(r);
    let list = readJSON(LOCAL_KEY, []).filter(w => w.id !== id);
    if (pub.wish || pub.performance) list = [{ id, ...pub, time: new Date().toISOString() }, ...list];
    writeJSON(LOCAL_KEY, list);
    localListeners.forEach(fn => fn(localWishes()));
    return { local: true };
  }

  const { db, F } = await fb();
  const { uid } = await guest();
  const rsvpRef = F.doc(db, 'rsvps', uid);
  const wishRef = F.doc(db, 'wishes', uid);
  const [rsvpSnap, wishSnap] = await Promise.all([F.getDoc(rsvpRef), F.getDoc(wishRef)]);
  const now = F.serverTimestamp();

  const batch = F.writeBatch(db);
  batch.set(rsvpRef, { ...r, updatedAt: now, ...(rsvpSnap.exists() ? {} : { createdAt: now }) }, { merge: true });
  const pub = publicPart(r);
  if (pub.wish || pub.performance) {
    batch.set(wishRef, { ...pub, updatedAt: now, ...(wishSnap.exists() ? {} : { createdAt: now }) }, { merge: true });
  } else if (wishSnap.exists()) {
    batch.delete(wishRef);
  }
  await batch.commit();
  return { local: false };
}

/* ---------- Sổ lời chúc (thời gian thực) ---------- */
const localListeners = new Set();
const localWishes = () => readJSON(LOCAL_KEY, []).map(w => ({ ...w, time: toDate(w.time) }));

export function watchWishes(onData, onError) {
  if (!hasFirebase) {
    localListeners.add(onData);
    onData(localWishes());
    return () => localListeners.delete(onData);
  }
  let stop = () => {}, cancelled = false;
  fb().then(({ db, F }) => {
    if (cancelled) return;
    const q = F.query(F.collection(db, 'wishes'), F.orderBy('createdAt', 'desc'), F.limit(400));
    stop = F.onSnapshot(q, snap => {
      onData(snap.docs.map(d => {
        const v = d.data({ serverTimestamps: 'estimate' });
        return { id: d.id, ...v, time: toDate(v.createdAt) };
      }));
    }, onError);
  }).catch(onError);
  return () => { cancelled = true; stop(); };
}

/* ---------- Quản trị ---------- */
export async function adminSignIn() {
  const { auth, A } = await fb();
  const provider = new A.GoogleAuthProvider();
  try { return (await A.signInWithPopup(auth, provider)).user; }
  catch (e) {
    if (e?.code === 'auth/popup-blocked' || e?.code === 'auth/operation-not-supported-in-this-environment') {
      await A.signInWithRedirect(auth, provider);
    }
    throw e;
  }
}
export async function adminSignOut() { const { auth, A } = await fb(); await A.signOut(auth); }
export async function watchAdminUser(cb) {
  const { auth, A } = await fb();
  return A.onAuthStateChanged(auth, cb);
}
export function watchRsvps(onData, onError) {
  let stop = () => {}, cancelled = false;
  fb().then(({ db, F }) => {
    if (cancelled) return;
    stop = F.onSnapshot(F.query(F.collection(db, 'rsvps'), F.orderBy('createdAt', 'desc')), snap => {
      onData(snap.docs.map(d => {
        const v = d.data({ serverTimestamps: 'estimate' });
        return { id: d.id, ...v, time: toDate(v.createdAt), updated: toDate(v.updatedAt) };
      }));
    }, onError);
  }).catch(onError);
  return () => { cancelled = true; stop(); };
}
export async function deleteWish(id) {
  const { db, F } = await fb();
  await F.deleteDoc(F.doc(db, 'wishes', id));
}
