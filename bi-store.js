import { db } from "./firebase.js";
import {
  collection, doc, addDoc, setDoc, getDocs, deleteDoc, serverTimestamp, onSnapshot
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const root = (uid) => collection(db, "users", uid, "bi_workbooks");

export async function listWorkbooks(uid) {
  const s = await getDocs(root(uid));
  const list = s.docs.map(d => ({ id: d.id, ...d.data() }));
  // Prefer newest first when timestamps exist
  list.sort((a, b) => {
    const ta = a.updatedAt?.toMillis?.() || a.createdAt?.toMillis?.() || 0;
    const tb = b.updatedAt?.toMillis?.() || b.createdAt?.toMillis?.() || 0;
    return tb - ta;
  });
  return list;
}

export async function createWorkbook(uid, name) {
  const r = await addDoc(root(uid), {
    name: String(name || "Workbook").trim(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return r.id;
}

export async function createSheet(uid, workbookId, name, columns = ["Column 1", "Column 2", "Column 3"]) {
  const r = await addDoc(collection(db, "users", uid, "bi_workbooks", workbookId, "sheets"), {
    name: String(name || "Sheet").trim(),
    columns,
    rows: [columns.map(() => "")],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return r.id;
}

export function watchSheets(uid, workbookId, callback) {
  return onSnapshot(
    collection(db, "users", uid, "bi_workbooks", workbookId, "sheets"),
    s => callback(s.docs.map(d => ({ id: d.id, ...d.data() }))),
    err => {
      console.error("watchSheets", err);
      callback([]);
    }
  );
}

export async function saveSheet(uid, workbookId, sheetId, payload) {
  await setDoc(
    doc(db, "users", uid, "bi_workbooks", workbookId, "sheets", sheetId),
    { ...payload, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

export async function removeSheet(uid, workbookId, sheetId) {
  await deleteDoc(doc(db, "users", uid, "bi_workbooks", workbookId, "sheets", sheetId));
}
